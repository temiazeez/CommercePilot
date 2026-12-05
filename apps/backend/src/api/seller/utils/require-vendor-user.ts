import { MedusaError } from "@medusajs/framework/utils"

type SellerMembership = {
  id: string
  vendor_id: string
}

export const resolveVendorScope = (
  actorId: string | undefined,
  memberships: SellerMembership[]
) => {
  const membership = memberships.find((candidate) => candidate.id === actorId)

  if (!membership) {
    throw new MedusaError(
      MedusaError.Types.UNAUTHORIZED,
      "Seller account is not registered"
    )
  }

  return {
    vendorId: membership.vendor_id,
    sellerId: membership.id,
  }
}
