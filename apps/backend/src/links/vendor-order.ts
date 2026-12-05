import OrderModule from "@medusajs/medusa/order"
import { defineLink } from "@medusajs/framework/utils"

import MarketplaceModule from "../modules/marketplace"

export default defineLink(
  { linkable: OrderModule.linkable.order, isList: true },
  MarketplaceModule.linkable.vendor
)
