import { MedusaError } from "@medusajs/framework/utils"
import { z } from "@medusajs/framework/zod"

export const SellerProductSchema = z.strictObject({
  title: z.string().trim().min(2).max(150),
  description: z.string().trim().max(5000).default(""),
  price: z.number().positive().max(1000000000),
  quantity: z.number().int().min(0).max(1000000),
  image_url: z.string().url().regex(/^https?:\/\//).optional(),
  published: z.boolean().default(false),
})

export type SellerProductInput = z.infer<typeof SellerProductSchema>

export const assertProductOwner = (vendorId: string, productVendorId?: string) => {
  if (!productVendorId || vendorId !== productVendorId) {
    throw new MedusaError(MedusaError.Types.NOT_FOUND, "Product not found")
  }
}
