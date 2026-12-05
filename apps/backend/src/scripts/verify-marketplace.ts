import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import type { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { reviewMarketplaceShopWorkflow } from "../workflows/review-marketplace-shop"

// Creates clearly named local test shops. They are returned to pending in finally.
export default async function verifyMarketplace({ container }: ExecArgs) {
  const baseUrl = "http://localhost:9000"
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const { data: channels } = await query.graph({ entity: "sales_channel", fields: ["id"], filters: { name: "CommercePilot Nigeria" } })
  const { data: keys } = await query.graph({ entity: "api_key", fields: ["token", "sales_channels_link.sales_channel_id"], filters: { type: "publishable" } })
  const key = keys.find((candidate) => candidate.sales_channels_link?.some((link) => link?.sales_channel_id === channels[0]?.id))
  assert(key?.token, "A marketplace publishable key must exist")
  const storeHeaders = { "x-publishable-api-key": key.token }
  async function request(path: string, options: { method?: string; body?: unknown; token?: string; store?: boolean } = {}) {
    const response = await fetch(`${baseUrl}${path}`, { method: options.method || "GET", headers: { "content-type": "application/json", Origin: "http://localhost:8001", ...(options.token ? { authorization: `Bearer ${options.token}` } : {}), ...(options.store ? storeHeaders : {}) }, body: options.body === undefined ? undefined : JSON.stringify(options.body) })
    const body = await response.json().catch(() => ({}))
    return { response, body }
  }
  const shops: string[] = []
  try {
    async function seller(label: string) {
      const email = `verify-${randomUUID()}@commercepilot.local`
      const password = randomUUID() + "!Aa9"
      const registered = await request("/auth/seller/emailpass/register", { method: "POST", body: { email, password } })
      assert.equal(registered.response.status, 200, "Seller registration")
      const setup = await request("/seller/onboarding", { method: "POST", token: registered.body.token, body: { name: `Local verification ${label} ${Date.now()}`, whatsappNumber: "+2348012345678" } })
      assert.equal(setup.response.status, 201, "Shop setup")
      shops.push(setup.body.shop.id)
      const login = await request("/auth/seller/emailpass", { method: "POST", body: { email, password } })
      return { token: login.body.token as string, shop: setup.body.shop as { id: string; handle: string } }
    }
    const first = await seller("A")
    const second = await seller("B")
    const image = await request("/seller/uploads", { method: "POST", token: first.token, body: { content: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jWZkAAAAASUVORK5CYII=" } })
    assert.equal(image.response.status, 201, "Photo upload")
    assert.equal((await fetch(image.body.file.url)).status, 200, "Uploaded photo is served")
    const initialNaira = 60_000
    const editedNaira = 61_000
    const input = { title: "Local verification item", description: "Synthetic product used for local checks.", price: initialNaira, quantity: 2, published: true, image_url: image.body.file.url }
    const created = await request("/seller/products", { method: "POST", token: first.token, body: input })
    assert.equal(created.response.status, 201, "Create priced product")
    const id = created.body.product.id as string
    const list = await request("/seller/products", { token: first.token })
    assert(list.body.products.some((product: { id: string }) => product.id === id))
    const variantId = list.body.products.find((product: { id: string }) => product.id === id).variants[0].id
    const pending = await request(`/store/marketplace/shops/${first.shop.handle}`, { store: true })
    assert.equal(pending.response.status, 404, "Pending shop is hidden")
    const legacy = await request(`/store/products?handle=${created.body.product.handle}`, { store: true })
    assert.equal(legacy.body.products.length, 0, "Pending product is hidden on core store endpoint")
    const forbidden = await request(`/seller/products/${id}`, { method: "POST", token: second.token, body: input })
    assert.equal(forbidden.response.status, 404, "Foreign product update is rejected")
    const foreignHide = await request(`/seller/products/${id}`, { method: "DELETE", token: second.token })
    assert.equal(foreignHide.response.status, 404, "Foreign product archive is rejected")
    const replacementImage = `${image.body.file.url}?edited=1`
    const updated = await request(`/seller/products/${id}`, { method: "POST", token: first.token, body: { ...input, image_url: replacementImage, price: editedNaira, quantity: 3 } })
    assert.equal(updated.response.status, 200, "Price and stock edit")
    const note = await request("/seller/customers", { method: "POST", token: first.token, body: { customer_name: "Test contact", customer_phone: "", message: "Synthetic local note" } })
    assert.equal(note.response.status, 201, "Customer note saved")
    const otherNotes = await request("/seller/customers", { token: second.token })
    assert.equal(otherNotes.body.customers.length, 0, "Other seller cannot see customer notes")
    const settings = await request("/seller/settings", { method: "POST", token: first.token, body: { name: "Local verification shop", whatsapp_number: "+2348012345678", order_methods: { checkout: true, whatsapp: true } } })
    assert.equal(settings.response.status, 200, "Shop settings saved")
    assert.equal((await request("/seller/orders", { token: first.token })).response.status, 200, "Seller orders load")
    await reviewMarketplaceShopWorkflow(container).run({ input: { id: first.shop.id, status: "approved" } })
    const approved = await request(`/store/marketplace/shops/${first.shop.handle}`, { store: true })
    assert.equal(approved.response.status, 200, "Approved shop is public")
    assert.equal(approved.body.products[0]?.price, editedNaira, "Public NGN price matches saved price")
    const publicProduct = await request(`/store/marketplace/products/${created.body.product.handle}`, { store: true })
    assert.equal(publicProduct.response.status, 200, "Direct approved product URL is reachable")
    const detail = await request(`/store/products?handle=${created.body.product.handle}&fields=*images`, { store: true })
    assert.equal(detail.body.products[0]?.images[0]?.url, replacementImage, "Edited photo also replaces the product gallery")
    const search = await request("/store/marketplace/search?q=verification", { store: true })
    assert(search.body.products.some((product: { id: string }) => product.id === id), "Product search finds seller inventory")
    const { body: regions } = await request("/store/regions", { store: true })
    const region = regions.regions.find((candidate: { currency_code: string }) => candidate.currency_code === "ngn")
    assert(region, "Nigerian region exists")
    const cart = await request("/store/carts", { method: "POST", store: true, body: { region_id: region.id } })
    assert.equal(cart.response.status, 200, "Guest cart created")
    const add = await request(`/store/carts/${cart.body.cart.id}/line-items`, { method: "POST", store: true, body: { variant_id: variantId, quantity: 1 } })
    assert.equal(add.response.status, 200, `Guest add to bag: ${JSON.stringify(add.body.message)}`)
    const secondProduct = await request("/seller/products", { method: "POST", token: second.token, body: input })
    assert.equal(secondProduct.response.status, 201, "Second seller product created")
    await reviewMarketplaceShopWorkflow(container).run({ input: { id: second.shop.id, status: "approved" } })
    const secondList = await request("/seller/products", { token: second.token })
    const secondVariant = secondList.body.products.find((product: { id: string }) => product.id === secondProduct.body.product.id).variants[0].id
    const mixedCart = await request(`/store/carts/${cart.body.cart.id}/line-items`, { method: "POST", store: true, body: { variant_id: secondVariant, quantity: 1 } })
    assert.equal(mixedCart.response.status, 400, "A cart cannot mix sellers")
    const browserPreviewSeconds = Math.min(600, Number(process.env.VERIFY_BROWSER_PREVIEW_SECONDS) || 0)
    if (browserPreviewSeconds > 0) {
      console.log(`LOCAL BROWSER CHECK: http://localhost:8001/ng/products/${created.body.product.handle}`)
      await new Promise((resolve) => setTimeout(resolve, browserPreviewSeconds * 1000))
    }
    await reviewMarketplaceShopWorkflow(container).run({ input: { id: first.shop.id, status: "suspended" } })
    const paused = await request(`/store/carts/${cart.body.cart.id}/line-items`, { method: "POST", store: true, body: { variant_id: variantId, quantity: 1 } })
    assert.equal(paused.response.status, 400, "Paused shop cannot receive more cart items")
    assert.equal((await request(`/store/marketplace/products/${created.body.product.handle}`, { store: true })).response.status, 404, "Paused product URL is hidden")
    console.log("MARKETPLACE VERIFICATION PASSED: registration, onboarding, photo upload/gallery edit, seller isolation, notes, settings, approval, direct product/search, guest cart, mixed-seller rejection, paused-shop rejection.")
  } finally {
    for (const id of shops) await reviewMarketplaceShopWorkflow(container).run({ input: { id, status: "pending" } })
  }
}
