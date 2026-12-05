import { model } from "@medusajs/framework/utils"

const VendorUser = model.define("vendor_user", {
  id: model.id().primaryKey(),
  vendor_id: model.text().index(),
  user_id: model.text().index(),
  role: model.enum(["owner", "staff"]).default("owner"),
})

export default VendorUser
