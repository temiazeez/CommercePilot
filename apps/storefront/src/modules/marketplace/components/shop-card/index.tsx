import Link from "next/link"
import type { PublicShop } from "../../data/public"

export default function ShopCard({ shop, countryCode }: { shop: PublicShop; countryCode: string }) {
  return <Link href={`/${countryCode}/shops/${shop.handle}`} className="cp-surface flex items-center gap-4 p-5 transition-colors hover:border-stone-500"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-lg font-semibold text-amber-900" aria-hidden="true">{shop.name.slice(0, 1).toUpperCase()}</span><span className="min-w-0"><span className="block break-words font-medium">{shop.name}</span><span className="mt-1 block text-sm text-stone-600">Visit shop</span></span><span className="ml-auto shrink-0 text-xl" aria-hidden="true">↗</span></Link>
}
