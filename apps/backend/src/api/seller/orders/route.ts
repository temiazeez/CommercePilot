import type { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import VendorOrderLink from "../../../links/vendor-order"
import { getVendorContext } from "../utils/vendor-context"

export const GET = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const { vendorId } = await getVendorContext(req)
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({ entity: VendorOrderLink.entryPoint, fields: ["order.id", "order.display_id", "order.status", "order.created_at", "order.email", "order.total", "order.currency_code"], filters: { vendor_id: vendorId }, pagination: { take: 100 } })
  res.json({ orders: data.map((row) => row.order) })
}
