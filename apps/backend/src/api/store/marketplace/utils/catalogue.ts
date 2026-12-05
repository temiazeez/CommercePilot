import type { MedusaRequest } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import VendorProductLink from "../../../../links/vendor-product"
import { MARKETPLACE_MODULE } from "../../../../modules/marketplace"
import type MarketplaceModuleService from "../../../../modules/marketplace/service"
import { collectPages } from "../../../../modules/marketplace/pagination"

export async function publicCatalogue(req: MedusaRequest, handle?: string, productHandle?: string) {
  const marketplace = req.scope.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  let productId: string | undefined
  let vendorIds: string[] | undefined
  if (productHandle) {
    const { data: requested } = await query.graph({ entity: "product", fields: ["id"], filters: { handle: productHandle, status: "published" } })
    productId = requested[0]?.id
    if (!productId) return { shops: [], products: [] }
    const { data: owners } = await query.graph({ entity: VendorProductLink.entryPoint, fields: ["vendor_id"], filters: { product_id: productId } })
    vendorIds = owners.map((owner) => owner.vendor_id)
    if (!vendorIds.length) return { shops: [], products: [] }
  }
  const vendors = await collectPages((skip, take) => marketplace.listVendors({ status: "approved", ...(handle ? { handle } : {}), ...(vendorIds ? { id: vendorIds } : {}) }, { skip, take, order: { id: "ASC" } }))
  const shops = vendors.map(({ id, name, handle, whatsapp_number, order_methods }) => ({ id, name, handle, whatsapp_number, order_methods }))
  if (!shops.length) return { shops, products: [] }
  const data = await collectPages((skip, take) => query.graph({
    entity: VendorProductLink.entryPoint,
    fields: ["vendor_id", "product.id", "product.title", "product.handle", "product.description", "product.status", "product.thumbnail", "product.variants.id", "product.variants.prices.amount", "product.variants.prices.currency_code", "product.sales_channels.id"],
    filters: { vendor_id: shops.map((shop) => shop.id), ...(productId ? { product_id: productId } : {}) },
    pagination: { skip, take, order: { product_id: "ASC" } },
  }).then((result) => result.data))
  const channelIds = (req as MedusaRequest & { publishable_key_context?: { sales_channel_ids: string[] } }).publishable_key_context?.sales_channel_ids || []
  const products = data.flatMap((row) => {
    const product = row.product
    const shop = shops.find((candidate) => candidate.id === row.vendor_id)
    if (!product || product.status !== "published" || !shop) return []
    if (!product.sales_channels?.some((channel) => channel && channelIds.includes(channel.id))) return []
    const prices = (product.variants || []).flatMap((variant) => (variant?.prices || []).filter((price) => price?.currency_code === "ngn").map((price) => Number(price!.amount)))
    if (!prices.length) return []
    return [{ id: product.id, title: product.title, handle: product.handle, description: product.description, thumbnail: product.thumbnail, price: Math.min(...prices), currency_code: "ngn", shop }]
  })
  return { shops, products }
}
