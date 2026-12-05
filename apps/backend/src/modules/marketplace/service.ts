import { MedusaError, MedusaService } from "@medusajs/framework/utils"

import CustomerEnquiry from "./models/customer-enquiry"
import Vendor from "./models/vendor"
import VendorUser from "./models/vendor-user"

export type VendorDraftInput = {
  name: string
  handle: string
  whatsappNumber?: string
}

export const createVendorDraft = (input: VendorDraftInput) => ({
  name: input.name.trim(),
  handle: input.handle.trim().toLowerCase(),
  whatsapp_number: input.whatsappNumber?.trim() || null,
  status: "pending" as const,
  order_methods: { checkout: true, whatsapp: true },
  payment_mode: "direct" as const,
  platform_fee_rate: 0,
})

export const ensureAvailableHandle = (handle: string, existingHandles: string[]) => {
  if (existingHandles.some((existing) => existing.toLowerCase() === handle.toLowerCase())) {
    throw new MedusaError(
      MedusaError.Types.DUPLICATE_ERROR,
      "Shop link is already in use"
    )
  }
}

export const createSuggestedHandle = (name: string, existingHandles: string[]) => {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "my-shop"
  const taken = new Set(existingHandles.map((handle) => handle.toLowerCase()))

  if (!taken.has(base)) return base

  let suffix = 2
  while (taken.has(`${base}-${suffix}`)) suffix += 1
  return `${base}-${suffix}`
}

export const createVendorMembership = (vendorId: string, userId: string) => ({
  vendor_id: vendorId,
  user_id: userId,
  role: "owner" as const,
})

class MarketplaceModuleService extends MedusaService({
  Vendor,
  VendorUser,
  CustomerEnquiry,
}) {}

export default MarketplaceModuleService
