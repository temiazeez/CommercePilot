import {
  createVendorDraft,
  createVendorMembership,
  createSuggestedHandle,
  ensureAvailableHandle,
} from "../service"

describe("marketplace vendor policy", () => {
  it("creates a pending seller with both ordering methods and no platform fee", () => {
    expect(
      createVendorDraft({
        name: "Amara Styles",
        handle: "amara-styles",
        whatsappNumber: "+2348012345678",
      })
    ).toEqual({
      name: "Amara Styles",
      handle: "amara-styles",
      whatsapp_number: "+2348012345678",
      status: "pending",
      order_methods: { checkout: true, whatsapp: true },
      payment_mode: "direct",
      platform_fee_rate: 0,
    })
  })

  it("rejects a handle that already belongs to another seller", () => {
    expect(() => ensureAvailableHandle("amara-styles", ["amara-styles"])).toThrow(
      "Shop link is already in use"
    )
  })

  it("gives a seller a readable shop link from their shop name", () => {
    expect(createSuggestedHandle("Ada's Finds", ["adas-finds"])).toBe(
      "adas-finds-2"
    )
  })

  it("keeps a seller membership scoped to one vendor", () => {
    expect(createVendorMembership("vendor_amara", "seller_1")).toEqual({
      vendor_id: "vendor_amara",
      user_id: "seller_1",
      role: "owner",
    })
  })
})
