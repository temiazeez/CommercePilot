import type { AuthenticatedMedusaRequest } from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { MARKETPLACE_MODULE } from "../../../modules/marketplace"
import type MarketplaceModuleService from "../../../modules/marketplace/service"
import { resolveVendorScope } from "./require-vendor-user"

export async function getVendorContext(req: AuthenticatedMedusaRequest) {
  const actorId = req.auth_context?.actor_id
  if (!actorId) throw new MedusaError(MedusaError.Types.UNAUTHORIZED, "Please sign in as a seller")
  const marketplace = req.scope.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
  const memberships = await marketplace.listVendorUsers({ id: actorId })
  const { vendorId } = resolveVendorScope(actorId, memberships)
  const shop = await marketplace.retrieveVendor(vendorId)
  return { marketplace, vendorId, shop }
}
