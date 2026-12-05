import { model } from "@medusajs/framework/utils"

const Vendor = model.define("vendor", {
  id: model.id().primaryKey(),
  name: model.text(),
  handle: model.text().unique(),
  status: model.enum(["pending", "approved", "suspended"]).default("pending"),
  whatsapp_number: model.text().nullable(),
  order_methods: model.json(),
  payment_mode: model.enum(["direct", "managed"]).default("direct"),
  platform_fee_rate: model.float().default(0),
})

export default Vendor
