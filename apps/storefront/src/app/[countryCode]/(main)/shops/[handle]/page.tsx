import { notFound } from "next/navigation"
import Link from "next/link"
import { getMarketplaceShop } from "@modules/marketplace/data/public"
import ProductCard from "@modules/marketplace/components/product-card"

export default async function PublicShopPage({ params }: { params: Promise<{ countryCode: string; handle: string }> }) {
  const { countryCode, handle } = await params
  const data = await getMarketplaceShop(handle).catch((error: Error) => { if (error.message === "Shop not found") notFound(); throw error })
  const whatsapp = data.shop.whatsapp_number?.replace(/\D/g, "").replace(/^0/, "234")
  return <div className="content-container py-10 sm:py-16"><Link href={`/${countryCode}/store`} className="cp-text-link text-sm">← All shops</Link><header className="mt-8 flex flex-col gap-6 border-b border-stone-200 pb-10 sm:flex-row sm:items-end sm:justify-between"><div><p className="cp-kicker">Independent shop</p><h1 className="mt-3 break-words text-4xl font-semibold tracking-tight sm:text-5xl">{data.shop.name}</h1><p className="mt-3 text-stone-600">Browse the collection. Find something you love.</p></div>{whatsapp && data.shop.order_methods.whatsapp && <a className="cp-secondary-link" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">Ask on WhatsApp <span aria-hidden="true">↗</span></a>}</header><section className="mt-9"><h2 className="mb-6 text-xl font-semibold">Products <span className="ml-2 text-base font-normal text-stone-500">{data.products.length}</span></h2>{data.products.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">{data.products.map((product) => <ProductCard key={product.id} product={product} countryCode={countryCode} />)}</div> : <div className="cp-empty"><h3>The collection is coming together.</h3><p>Check back soon to see what this shop has added.</p></div>}</section></div>
}
