import type { MedusaRequest } from "@medusajs/framework/http"
import { MARKETPLACE_MODULE } from "../../../../../modules/marketplace"
import { publicCatalogue } from "../catalogue"

jest.mock("../../../../../links/vendor-product", () => ({ __esModule: true, default: { entryPoint: "vendor_product" } }))

function request(vendorCount: number, productCount: number) {
  const vendors = Array.from({ length: vendorCount }, (_, index) => ({ id: `shop_${index}`, name: `Shop ${index}`, handle: `shop-${index}`, order_methods: { checkout: true } }))
  const rows = Array.from({ length: productCount }, (_, index) => ({ vendor_id: "shop_0", product: { id: `product_${index}`, title: `Item ${index}`, handle: `item-${index}`, status: "published", variants: [{ prices: [{ amount: 100, currency_code: "ngn" }] }], sales_channels: [{ id: "channel" }] } }))
  return { scope: { resolve: (key: string) => key === MARKETPLACE_MODULE ? { listVendors: async (_filters: unknown, options: { skip?: number; take?: number }) => vendors.slice(options.skip || 0, (options.skip || 0) + (options.take || 15)) } : { graph: async (options: { pagination?: { skip?: number; take?: number } }) => ({ data: rows.slice(options.pagination?.skip || 0, (options.pagination?.skip || 0) + (options.pagination?.take || 200)) }) } }, publishable_key_context: { sales_channel_ids: ["channel"] } } as unknown as MedusaRequest
}

describe("public catalogue paging", () => {
  it("does not lose approved shops beyond the first hundred", async () => {
    expect((await publicCatalogue(request(101, 0))).shops).toHaveLength(101)
  })
  it("keeps approved products beyond the first two hundred reachable", async () => {
    const { products } = await publicCatalogue(request(1, 201))
    expect(products.find((product) => product.handle === "item-200")).toBeDefined()
  })
})
