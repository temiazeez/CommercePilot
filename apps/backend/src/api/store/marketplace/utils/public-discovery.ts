export type PublicShop = {
  id: string
  name: string
  handle: string
  order_methods: Record<string, boolean> | null
}

export const approvedShops = <T extends { status: string }>(shops: T[]) =>
  shops.filter((shop) => shop.status === "approved")

export const matchesMarketplaceSearch = (
  shop: Pick<PublicShop, "name" | "handle">,
  query: string
) => {
  const needle = query.trim().toLowerCase()
  return shop.name.toLowerCase().includes(needle) || shop.handle.toLowerCase().includes(needle)
}
