import { SellerOnboardingSchema } from "../../onboarding/route"
import { SellerSettingsSchema } from "../seller-schemas"

describe("required seller WhatsApp", () => {
  it.each(["       ", "abcdefghijk", "() () () ()", "1234567"])("rejects unusable number %j in setup and settings", (number) => {
    expect(SellerOnboardingSchema.safeParse({ name: "My shop", whatsappNumber: number }).success).toBe(false)
    expect(SellerSettingsSchema.safeParse({ name: "My shop", whatsapp_number: number, order_methods: { checkout: true, whatsapp: true } }).success).toBe(false)
  })
  it("accepts a formatted Nigerian number", () => {
    expect(SellerOnboardingSchema.safeParse({ name: "My shop", whatsappNumber: "+234 801 234 5678" }).success).toBe(true)
  })
})
