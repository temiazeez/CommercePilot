import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { publicCatalogue } from "../../utils/catalogue"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const { products } = await publicCatalogue(req, undefined, req.params.handle)
  const product = products.find((candidate) => candidate.handle === req.params.handle)
  if (!product) throw new MedusaError(MedusaError.Types.NOT_FOUND, "Product not found")
  res.json({ product })
}
