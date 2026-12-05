import { MedusaError } from "@medusajs/framework/utils"

export function assertCheckoutShops(shops: { id: string; status: string; checkout: boolean }[]) {
  if (shops.some((shop) => shop.status !== "approved")) throw new MedusaError(MedusaError.Types.INVALID_DATA, "This shop is currently unavailable.")
  if (shops.some((shop) => !shop.checkout)) throw new MedusaError(MedusaError.Types.INVALID_DATA, "This seller takes orders on WhatsApp. Please contact the shop.")
  if (new Set(shops.map((shop) => shop.id)).size > 1) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Please order from one shop at a time. Check out your current bag first.")
}
