import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import { ContainerRegistrationKeys, MedusaError, Modules } from "@medusajs/framework/utils"
import VendorProductLink from "../links/vendor-product"
import VendorOrderLink from "../links/vendor-order"
import { MARKETPLACE_MODULE } from "../modules/marketplace"

export default async function marketplaceOrder({ event: { data }, container }: SubscriberArgs<{ id: string }>) {
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const { data: existing } = await query.graph({ entity: VendorOrderLink.entryPoint, fields: ["order_id"], filters: { order_id: data.id } })
  if (existing.length) return
  const { data: orders } = await query.graph({ entity: "order", fields: ["items.product_id"], filters: { id: data.id } })
  const productIds = (orders[0]?.items || []).map((item) => item?.product_id).filter((id): id is string => Boolean(id))
  if (!productIds.length) return
  const { data: links } = await query.graph({ entity: VendorProductLink.entryPoint, fields: ["vendor_id"], filters: { product_id: productIds } })
  const vendors = [...new Set(links.map((row) => row.vendor_id))]
  if (vendors.length !== 1) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Marketplace order must have one seller")
  await container.resolve(ContainerRegistrationKeys.LINK).create({ [Modules.ORDER]: { order_id: data.id }, [MARKETPLACE_MODULE]: { vendor_id: vendors[0] } })
}

export const config: SubscriberConfig = { event: "order.placed" }
