import { assertProductOwner, SellerProductSchema } from "../seller-products"

describe("seller product boundaries", () => {
  it("rejects another seller's product", () => {
    expect(() => assertProductOwner("vendor_a", "vendor_b")).toThrow("Product not found")
  })

  it("allows the owning seller", () => {
    expect(() => assertProductOwner("vendor_a", "vendor_a")).not.toThrow()
  })

  it("rejects negative prices and fractional stock", () => {
    expect(SellerProductSchema.safeParse({ title: "A bag", price: -1, quantity: 2 }).success).toBe(false)
    expect(SellerProductSchema.safeParse({ title: "A bag", price: 60000, quantity: 1.5 }).success).toBe(false)
  })

  it("accepts a naira price without converting it to kobo", () => {
    expect(SellerProductSchema.parse({ title: "A bag", price: 60000, quantity: 2 }).price).toBe(60000)
  })
})
