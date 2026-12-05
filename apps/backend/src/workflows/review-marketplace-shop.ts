import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { createStep, createWorkflow, StepResponse, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { updateProductsWorkflow } from "@medusajs/medusa/core-flows"
import { MARKETPLACE_MODULE } from "../modules/marketplace"
import type MarketplaceModuleService from "../modules/marketplace/service"
import VendorProductLink from "../links/vendor-product"

type Input = { id: string; status: "approved" | "suspended" | "pending" }
const reviewMarketplaceShopStep = createStep("review-marketplace-shop", async (input: Input, { container }) => {
  const marketplace = container.resolve<MarketplaceModuleService>(MARKETPLACE_MODULE)
  await marketplace.retrieveVendor(input.id)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const { data: channels } = await query.graph({ entity: "sales_channel", fields: ["id"], filters: { name: "CommercePilot Nigeria" } })
  if (!channels[0]) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Marketplace sales channel is not configured")
  const { data: products } = await query.graph({ entity: VendorProductLink.entryPoint, fields: ["product_id"], filters: { vendor_id: input.id } })
  // Hide the shop first; expose its products only after the channel update succeeds.
  await marketplace.updateVendors({ id: input.id, status: "pending" })
  if (products.length) await updateProductsWorkflow(container).run({ input: { products: products.map((row) => ({ id: row.product_id, sales_channels: input.status === "approved" ? [{ id: channels[0].id }] : [] })) } })
  const shop = await marketplace.updateVendors(input)
  return new StepResponse({ shop })
})
export const reviewMarketplaceShopWorkflow = createWorkflow("review-marketplace-shop", (input: Input) => new WorkflowResponse(reviewMarketplaceShopStep(input)))
