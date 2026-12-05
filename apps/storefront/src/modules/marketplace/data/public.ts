import "server-only"

export type PublicShop = { id: string; name: string; handle: string; whatsapp_number: string | null; order_methods: { checkout: boolean; whatsapp: boolean } }
export type MarketplaceProduct = { id: string; title: string; handle: string; thumbnail: string | null; description: string | null; price: number; currency_code: string; shop: PublicShop }
type Catalogue = { shops: PublicShop[]; products: MarketplaceProduct[] }

async function marketplaceFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"}/store/marketplace${path}`, { cache: "no-store", headers: { "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "" } })
  if (!response.ok) throw new Error(response.status === 404 ? "Shop not found" : "We could not load the marketplace. Please try again.")
  return response.json()
}

export const searchMarketplaceProducts = (query = "") => marketplaceFetch<Catalogue>(`/search?q=${encodeURIComponent(query)}`)
export const getMarketplaceShop = (handle: string) => marketplaceFetch<{ shop: PublicShop; products: MarketplaceProduct[] }>(`/shops/${encodeURIComponent(handle)}`)
export const listMarketplaceShops = () => marketplaceFetch<{ shops: PublicShop[] }>("/shops")
export const getMarketplaceProduct = (handle: string) => marketplaceFetch<{ product: MarketplaceProduct }>(`/products/${encodeURIComponent(handle)}`)
