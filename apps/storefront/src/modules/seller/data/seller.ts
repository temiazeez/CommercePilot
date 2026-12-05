const backendUrl =
  process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"

export type SellerShop = {
  id: string
  name: string
  handle: string
  status: "pending" | "approved" | "suspended"
  whatsapp_number: string | null
  order_methods: { checkout: boolean; whatsapp: boolean }
}
export type SellerProduct = {
  id: string
  title: string
  description: string | null
  handle: string
  status: string
  thumbnail: string | null
  variants: {
    prices?: { currency_code: string; amount: number }[]
    inventory_items?: {
      inventory?: {
        location_levels?: {
          stocked_quantity: number
          reserved_quantity: number
        }[]
      }
    }[]
  }[]
}
export type SellerOrder = {
  id: string
  display_id: number
  status: string
  email: string
  total: number
  currency_code: string
  created_at: string
}
export type CustomerNote = {
  id: string
  customer_name: string
  customer_phone: string
  message: string
  created_at: string
}
export type CustomerProfile = {
  id: string
  name: string
  email: string
  phone: string
  order_count: number
  total_spent: number
  currency_code: string
  last_activity_at: string
  orders: SellerOrder[]
  notes: CustomerNote[]
}

export async function sellerRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = sessionStorage.getItem("commercepilot_seller_token")
  if (!token) throw new Error("Please sign in to continue.")
  const response = await fetch(`${backendUrl}/seller${path}`, {
    ...options,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
      ...options.headers,
    },
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok)
    throw new Error(
      response.status === 401
        ? "Please sign in again to continue."
        : body.message || "We could not save this. Please try again.",
    )
  return body as T
}

export const naira = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount)

export function productPrice(product: SellerProduct) {
  return (
    product.variants?.[0]?.prices?.find(
      (price) => price.currency_code === "ngn",
    )?.amount || 0
  )
}
