import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"

import { MARKETPLACE_MODULE } from "../../../modules/marketplace"
import type MarketplaceModuleService from "../../../modules/marketplace/service"
import { resolveVendorScope } from "../utils/require-vendor-user"

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) => {
  const marketplaceModuleService: MarketplaceModuleService = req.scope.resolve(
    MARKETPLACE_MODULE
  )
  const memberships = await marketplaceModuleService.listVendorUsers({
    id: req.auth_context?.actor_id,
  })
  const { vendorId, sellerId } = resolveVendorScope(
    req.auth_context?.actor_id,
    memberships
  )
  const shop = await marketplaceModuleService.retrieveVendor(vendorId)

  res.json({ seller: { id: sellerId }, shop })
}
