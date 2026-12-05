import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { reviewMarketplaceShopWorkflow } from "../../../../workflows/review-marketplace-shop"

export const POST = async (req: MedusaRequest<{ status: "approved" | "pending" | "suspended" }>, res: MedusaResponse) => {
  const { result } = await reviewMarketplaceShopWorkflow(req.scope).run({ input: { id: req.params.id, status: req.validatedBody.status } })
  res.json(result)
}
