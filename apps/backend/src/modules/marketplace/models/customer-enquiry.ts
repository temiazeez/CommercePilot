import { model } from "@medusajs/framework/utils"

const CustomerEnquiry = model.define("customer_enquiry", {
  id: model.id().primaryKey(),
  vendor_id: model.text().index(),
  product_id: model.text().nullable(),
  customer_name: model.text().nullable(),
  customer_phone: model.text().nullable(),
  message: model.text().nullable(),
  status: model.enum(["new", "contacted", "closed"]).default("new"),
})

export default CustomerEnquiry
