import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { MARKETPLACE_MODULE } from "../../../modules/marketplace"
import type MarketplaceModuleService from "../../../modules/marketplace/service"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const shops = await req.scope.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE).listVendors({}, { take: 100, order: { created_at: "DESC" } })
  res.json({ shops })
}
