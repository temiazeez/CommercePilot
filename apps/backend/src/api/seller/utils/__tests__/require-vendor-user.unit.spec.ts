import { resolveVendorScope } from "../require-vendor-user"

describe("seller tenant scope", () => {
  it("resolves the seller's own vendor from the authenticated actor", () => {
    expect(
      resolveVendorScope("seller_member_1", [
        { id: "seller_member_1", vendor_id: "vendor_amara" },
      ])
    ).toEqual({ vendorId: "vendor_amara", sellerId: "seller_member_1" })
  })

  it("rejects a request without a registered seller membership", () => {
    expect(() => resolveVendorScope("unknown", [])).toThrow(
      "Seller account is not registered"
    )
  })
})
