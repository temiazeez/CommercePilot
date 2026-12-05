import { randomUUID } from "node:crypto"
import { ContainerRegistrationKeys, MedusaError, Modules } from "@medusajs/framework/utils"
import { createStep, createWorkflow, StepResponse, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { createProductsWorkflow, deleteProductsWorkflow, createInventoryLevelsWorkflow, updateProductsWorkflow, updateInventoryLevelsWorkflow } from "@medusajs/medusa/core-flows"
import type { SellerProductInput } from "../api/seller/utils/seller-products"
import { assertProductOwner } from "../api/seller/utils/seller-products"
import VendorProductLink from "../links/vendor-product"
import { MARKETPLACE_MODULE } from "../modules/marketplace"
import type MarketplaceModuleService from "../modules/marketplace/service"

type Input = { vendorId: string; productId?: string; action: "create" | "update" | "archive"; product?: SellerProductInput }

const manageSellerProductStep = createStep("manage-seller-product", async (input: Input, { container }) => {
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const shop = await container.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE).retrieveVendor(input.vendorId)
  if (input.action === "update") {
    const { data: links } = await query.graph({ entity: VendorProductLink.entryPoint, fields: ["vendor_id"], filters: { product_id: input.productId } })
    assertProductOwner(input.vendorId, links[0]?.vendor_id as string | undefined)
    const { data: products } = await query.graph({ entity: "product", fields: ["variants.id", "variants.inventory_items.inventory.location_levels.*"], filters: { id: input.productId } })
    const variant = products[0]?.variants?.[0]
    const level = variant?.inventory_items?.[0]?.inventory?.location_levels?.[0]
    if (!variant || !level) throw new MedusaError(MedusaError.Types.INVALID_DATA, "This product needs inventory setup before editing.")
    const product = input.product!
    if (product.quantity < Number(level.reserved_quantity)) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Stock cannot be lower than units already reserved for orders.")
    await updateProductsWorkflow(container).run({ input: { products: [{ id: input.productId!, title: product.title, description: product.description, status: product.published ? "published" : "draft", thumbnail: product.image_url || null, images: product.image_url ? [{ url: product.image_url }] : [], variants: [{ id: variant.id, prices: [{ currency_code: "ngn", amount: product.price }] }] }] } })
    await updateInventoryLevelsWorkflow(container).run({ input: { updates: [{ id: level.id, inventory_item_id: level.inventory_item_id, location_id: level.location_id, stocked_quantity: product.quantity }] } })
    return new StepResponse({ id: input.productId })
  }
  if (input.action === "archive") {
    const { data: links } = await query.graph({ entity: VendorProductLink.entryPoint, fields: ["vendor_id", "product_id"], filters: { product_id: input.productId } })
    assertProductOwner(input.vendorId, links[0]?.vendor_id as string | undefined)
    await updateProductsWorkflow(container).run({ input: { products: [{ id: input.productId!, status: "draft" }] } })
    return new StepResponse({ id: input.productId })
  }
  const product = input.product!
  const [{ data: profiles }, { data: channels }, { data: locations }] = await Promise.all([
    query.graph({ entity: "shipping_profile", fields: ["id"], filters: { type: "default" } }),
    query.graph({ entity: "sales_channel", fields: ["id"], filters: { name: "CommercePilot Nigeria" } }),
    query.graph({ entity: "stock_location", fields: ["id", "sales_channels.id"] }),
  ])
  const location = locations.find((candidate) => candidate.sales_channels?.some((channel) => channel?.id === channels[0]?.id))
  if (!profiles[0] || !channels[0] || !location) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Shop delivery setup is not ready. Please contact support.")
  const { result } = await createProductsWorkflow(container).run({ input: { products: [{
    title: product.title, description: product.description,
    handle: `${product.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 45)}-${randomUUID().slice(0, 8)}`,
    status: product.published ? "published" : "draft",
    shipping_profile_id: profiles[0].id,
    thumbnail: product.image_url,
    images: product.image_url ? [{ url: product.image_url }] : [],
    sales_channels: shop.status === "approved" ? [{ id: channels[0].id }] : [],
    options: [{ title: "Option", values: ["Standard"] }],
    variants: [{ title: "Standard", sku: randomUUID(), manage_inventory: true, allow_backorder: false, options: { Option: "Standard" }, prices: [{ currency_code: "ngn", amount: product.price }] }],
  }] } })
  const created = result[0]
  try {
    const { data: products } = await query.graph({ entity: "product", fields: ["id", "variants.inventory_items.inventory_item_id"], filters: { id: created.id } })
    const inventoryId = products[0]?.variants?.[0]?.inventory_items?.[0]?.inventory_item_id
    if (!inventoryId) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Product inventory could not be created")
    await createInventoryLevelsWorkflow(container).run({ input: { inventory_levels: [{ inventory_item_id: inventoryId, location_id: location.id, stocked_quantity: product.quantity }] } })
    const link = container.resolve(ContainerRegistrationKeys.LINK)
    await link.create({ [Modules.PRODUCT]: { product_id: created.id }, [MARKETPLACE_MODULE]: { vendor_id: input.vendorId } })
    return new StepResponse(created)
  } catch (error) {
    await deleteProductsWorkflow(container).run({ input: { ids: [created.id] } })
    throw error
  }
})

export const manageSellerProductWorkflow = createWorkflow("manage-seller-product", (input: Input) => new WorkflowResponse(manageSellerProductStep(input)))
