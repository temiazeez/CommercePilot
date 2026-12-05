import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"

import { publicCatalogue } from "../../utils/catalogue"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const { shops, products } = await publicCatalogue(req, req.params.handle)
  const shop = shops[0]
  if (!shop) throw new MedusaError(MedusaError.Types.NOT_FOUND, "Shop not found")
  res.json({ shop, products })
}
