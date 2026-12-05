import Link from "next/link"
import type { MarketplaceProduct } from "../../data/public"

export default function ProductCard({ product, countryCode }: { product: MarketplaceProduct; countryCode: string }) {
  return <article className="cp-product-card">
    <Link href={`/${countryCode}/products/${product.handle}`} className="group block">
      <div className="cp-product-image">{product.thumbnail ? <img src={product.thumbnail} alt={product.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]" /> : <span className="text-sm text-stone-500">Photo coming soon</span>}</div>
      <div className="mt-4"><h3 className="min-h-12 break-words text-base font-medium leading-6">{product.title}</h3><span className="mt-1 block text-sm font-semibold tabular-nums">{new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(product.price)}</span></div>
    </Link>
    <Link href={`/${countryCode}/shops/${product.shop.handle}`} className="mt-1 inline-flex min-h-11 max-w-full items-center break-words text-sm text-stone-600 hover:text-amber-800"><span className="min-w-0 break-words">{product.shop.name}</span><span aria-hidden="true" className="ml-1 shrink-0">↗</span></Link>
  </article>
}
