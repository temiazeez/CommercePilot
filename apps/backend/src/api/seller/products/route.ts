import type { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import VendorProductLink from "../../../links/vendor-product"
import { manageSellerProductWorkflow } from "../../../workflows/manage-seller-product"
import type { SellerProductInput } from "../utils/seller-products"
import { getVendorContext } from "../utils/vendor-context"

export const GET = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const { vendorId } = await getVendorContext(req)
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({ entity: VendorProductLink.entryPoint, fields: ["product.id", "product.title", "product.description", "product.handle", "product.status", "product.thumbnail", "product.variants.id", "product.variants.prices.*", "product.variants.inventory_items.inventory.location_levels.*"], filters: { vendor_id: vendorId }, pagination: { take: 100 } })
  res.json({ products: data.map((row) => row.product) })
}

export const POST = async (req: AuthenticatedMedusaRequest<SellerProductInput>, res: MedusaResponse) => {
  const { vendorId } = await getVendorContext(req)
  const { result } = await manageSellerProductWorkflow(req.scope).run({ input: { vendorId, action: "create", product: req.validatedBody } })
  res.status(201).json({ product: result })
}
