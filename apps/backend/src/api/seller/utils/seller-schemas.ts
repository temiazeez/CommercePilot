import { z } from "@medusajs/framework/zod"
export const WhatsappNumberSchema = z.string().trim().max(25).regex(/^\+?[0-9\s()-]+$/, "Enter a valid WhatsApp number").refine((value) => {
  const digits = value.replace(/\D/g, "")
  return digits.length >= 10 && digits.length <= 15
}, "Enter a WhatsApp number with 10 to 15 digits")
export const SellerUploadSchema = z.strictObject({ content: z.string().min(8).max(4200000) })
export const ShopReviewSchema = z.strictObject({ status: z.enum(["approved", "pending", "suspended"]) })

export const SellerSettingsSchema = z.strictObject({
  name: z.string().trim().min(2).max(100),
  whatsapp_number: WhatsappNumberSchema,
  order_methods: z.strictObject({ checkout: z.boolean(), whatsapp: z.boolean() }).refine((value) => value.checkout || value.whatsapp, "Choose at least one way to receive orders"),
})

export const CustomerNoteSchema = z.strictObject({
  customer_name: z.string().trim().min(2).max(100),
  customer_phone: z.string().trim().max(30).default(""),
  message: z.string().trim().min(1).max(2000),
})
