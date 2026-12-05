import ProductModule from "@medusajs/medusa/product"
import { defineLink } from "@medusajs/framework/utils"

import MarketplaceModule from "../modules/marketplace"

export default defineLink(
  { linkable: ProductModule.linkable.product, isList: true },
  MarketplaceModule.linkable.vendor
)
