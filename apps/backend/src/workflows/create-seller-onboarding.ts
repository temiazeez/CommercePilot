import {
  createStep,
  createWorkflow,
  StepResponse,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { setAuthAppMetadataStep } from "@medusajs/medusa/core-flows"

import { MARKETPLACE_MODULE } from "../modules/marketplace"
import { collectPages } from "../modules/marketplace/pagination"
import MarketplaceModuleService, {
  createSuggestedHandle,
  createVendorDraft,
} from "../modules/marketplace/service"

export type SellerOnboardingInput = {
  name: string
  whatsappNumber: string
  authIdentityId: string
}

const createSellerVendorStep = createStep(
  "create-seller-vendor",
  async (input: SellerOnboardingInput, { container }) => {
    const marketplace = container.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
    const existing = await collectPages((skip, take) => marketplace.listVendors({}, { skip, take, order: { id: "ASC" } }))
    const handle = createSuggestedHandle(
      input.name,
      existing.map((vendor) => vendor.handle)
    )
    const vendor = await marketplace.createVendors(
      createVendorDraft({ ...input, handle })
    )
    return new StepResponse(vendor, vendor.id)
  },
  async (vendorId, { container }) => {
    if (!vendorId) return
    const marketplace = container.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
    await marketplace.deleteVendors(vendorId)
  }
)

const createSellerMembershipStep = createStep(
  "create-seller-membership",
  async (
    input: { vendorId: string; authIdentityId: string },
    { container }
  ) => {
    const marketplace = container.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
    const membership = await marketplace.createVendorUsers({
      vendor_id: input.vendorId,
      user_id: input.authIdentityId,
      role: "owner",
    })

    return new StepResponse(membership, membership.id)
  },
  async (membershipId, { container }) => {
    if (!membershipId) return
    const marketplace = container.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
    await marketplace.deleteVendorUsers(membershipId)
  }
)

const createSellerOnboardingWorkflow = createWorkflow(
  "create-seller-onboarding",
  (input: SellerOnboardingInput) => {
    const vendor = createSellerVendorStep(input)
    const membership = createSellerMembershipStep(
      transform({ input, vendor }, ({ input, vendor }) => ({
        vendorId: vendor.id,
        authIdentityId: input.authIdentityId,
      }))
    )

    setAuthAppMetadataStep({
      authIdentityId: input.authIdentityId,
      actorType: "seller",
      value: membership.id,
    })

    return new WorkflowResponse({ vendor, membership })
  }
)

export default createSellerOnboardingWorkflow
