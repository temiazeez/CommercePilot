import type { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { getVendorContext } from "../utils/vendor-context"
import { manageSellerShopWorkflow } from "../../../workflows/manage-seller-shop"

export const GET = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const { shop } = await getVendorContext(req)
  res.json({ shop })
}

export const POST = async (req: AuthenticatedMedusaRequest<{ name: string; whatsapp_number: string; order_methods: { checkout: boolean; whatsapp: boolean } }>, res: MedusaResponse) => {
  const { vendorId } = await getVendorContext(req)
  const { result } = await manageSellerShopWorkflow(req.scope).run({ input: { vendorId, action: "settings", data: req.validatedBody } })
  res.json(result)
}
