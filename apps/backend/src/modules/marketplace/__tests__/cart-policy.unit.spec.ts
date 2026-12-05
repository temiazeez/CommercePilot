import { assertCheckoutShops } from "../cart-policy"

describe("marketplace checkout", () => {
  it("requires one approved seller in the bag", () => {
    expect(() => assertCheckoutShops([{ id: "a", status: "approved", checkout: true }, { id: "b", status: "approved", checkout: true }])).toThrow("one shop")
  })
  it("blocks a shop paused after the product was added", () => {
    expect(() => assertCheckoutShops([{ id: "a", status: "suspended", checkout: true }])).toThrow("unavailable")
  })
  it("honours WhatsApp-only sellers", () => {
    expect(() => assertCheckoutShops([{ id: "a", status: "approved", checkout: false }])).toThrow("WhatsApp")
  })
  it("accepts several products from the same approved shop", () => {
    expect(() => assertCheckoutShops([{ id: "a", status: "approved", checkout: true }, { id: "a", status: "approved", checkout: true }])).not.toThrow()
  })
})
