import SalesChannelModule from "@medusajs/medusa/sales-channel"
import { defineLink } from "@medusajs/framework/utils"

import MarketplaceModule from "../modules/marketplace"

export default defineLink(
  SalesChannelModule.linkable.salesChannel,
  MarketplaceModule.linkable.vendor
)
