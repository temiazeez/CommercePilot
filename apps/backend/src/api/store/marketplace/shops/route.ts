import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"

import { publicCatalogue } from "../utils/catalogue"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const { shops } = await publicCatalogue(req)
  res.json({ shops })
}
