import type { MedusaContainer } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { addToCartWorkflow, completeCartWorkflow } from "@medusajs/medusa/core-flows"
import VendorProductLink from "../../links/vendor-product"
import { assertCheckoutShops } from "../../modules/marketplace/cart-policy"

async function validateMarketplaceCart(container: MedusaContainer, cartId: string, variantIds: string[] = []) {
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const { data: carts } = await query.graph({ entity: "cart", fields: ["items.product_id"], filters: { id: cartId } })
  const productIds = new Set((carts[0]?.items || []).map((item) => item?.product_id).filter((id): id is string => Boolean(id)))
  if (variantIds.length) {
    const { data: variants } = await query.graph({ entity: "product_variant", fields: ["product.id"], filters: { id: variantIds } })
    variants.forEach((variant) => { if (variant.product?.id) productIds.add(variant.product.id) })
  }
  if (!productIds.size) return
  const { data: links } = await query.graph({ entity: VendorProductLink.entryPoint, fields: ["product_id", "product.status", "vendor.id", "vendor.status", "vendor.order_methods"], filters: { product_id: [...productIds] } })
  if (links.length !== productIds.size || links.some((row) => row.product?.status !== "published")) throw new MedusaError(MedusaError.Types.INVALID_DATA, "An item in your bag is no longer available.")
  assertCheckoutShops(links.map((row) => ({ id: row.vendor!.id, status: row.vendor!.status, checkout: row.vendor!.order_methods?.checkout === true })))
}

addToCartWorkflow.hooks.validate(async ({ input }, { container }) => {
  await validateMarketplaceCart(container, input.cart_id, input.items.map((item) => item.variant_id).filter((id): id is string => Boolean(id)))
})

completeCartWorkflow.hooks.validate(async ({ input }, { container }) => {
  await validateMarketplaceCart(container, input.id)
})
