import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"

import { publicCatalogue } from "../utils/catalogue"
import { matchesMarketplaceSearch } from "../utils/public-discovery"

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query = String(req.query.q || "").trim()
  if (query.length > 150) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Please use a shorter search")
  const { shops, products } = await publicCatalogue(req)
  res.json({
    shops: query ? shops.filter((shop) => matchesMarketplaceSearch(shop, query)) : shops,
    products: query ? products.filter((product) => `${product.title} ${product.description || ""} ${product.shop.name}`.toLowerCase().includes(query.toLowerCase())) : products,
  })
}
