import type { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { getVendorContext } from "../../utils/vendor-context"
import { manageSellerProductWorkflow } from "../../../../workflows/manage-seller-product"
import type { SellerProductInput } from "../../utils/seller-products"

export const POST = async (req: AuthenticatedMedusaRequest<SellerProductInput>, res: MedusaResponse) => {
  const { vendorId } = await getVendorContext(req)
  const { result } = await manageSellerProductWorkflow(req.scope).run({ input: { vendorId, productId: req.params.id, action: "update", product: req.validatedBody } })
  res.json({ product: result })
}

export const DELETE = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const { vendorId } = await getVendorContext(req)
  await manageSellerProductWorkflow(req.scope).run({ input: { vendorId, productId: req.params.id, action: "archive" } })
  res.json({ id: req.params.id, archived: true })
}
