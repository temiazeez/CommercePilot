import { createStep, createWorkflow, StepResponse, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { MARKETPLACE_MODULE } from "../modules/marketplace"
import type MarketplaceModuleService from "../modules/marketplace/service"

type Input = { vendorId: string } & (
  { action: "settings"; data: { name: string; whatsapp_number: string; order_methods: { checkout: boolean; whatsapp: boolean } } } |
  { action: "note"; data: { customer_name: string; customer_phone: string; message: string } }
)

const manageSellerShopStep = createStep("manage-seller-shop", async (input: Input, { container }): Promise<StepResponse<Record<string, unknown>>> => {
  const marketplace = container.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
  if (input.action === "settings") {
    const shop = await marketplace.updateVendors({ id: input.vendorId, ...input.data })
    return new StepResponse({ shop })
  }
  const note = await marketplace.createCustomerEnquiries({ vendor_id: input.vendorId, ...input.data })
  return new StepResponse({ note })
})

export const manageSellerShopWorkflow = createWorkflow("manage-seller-shop", (input: Input) => new WorkflowResponse(manageSellerShopStep(input)))
