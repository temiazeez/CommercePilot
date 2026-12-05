import Link from "next/link"
import { searchMarketplaceProducts } from "../../data/public"
import ProductCard from "../product-card"
import ShopCard from "../shop-card"

export default async function Catalogue({ countryCode, query }: { countryCode: string; query: string }) {
  const result = await searchMarketplaceProducts(query).then((data) => ({ data, error: "" })).catch((error: Error) => ({ data: null, error: error.message }))
  return <div className="content-container pb-20 pt-12 sm:pt-16">
    <div className="cp-catalogue-hero flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><div><p className="cp-kicker">Independent shops, all here</p><h1 className="mt-4 max-w-[16ch] text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl">Find your next favourite</h1><p className="mt-5 max-w-lg text-base leading-7 text-stone-600">Shop at your pace. Meet the people behind the products.</p></div><Link href={`/${countryCode}/sell?role=seller`} className="cp-text-link min-h-11 shrink-0 text-sm">Have something to sell? <span aria-hidden="true">↗</span></Link></div>
    <form action={`/${countryCode}/store`} method="get" role="search" className="my-9 flex max-w-2xl gap-2 rounded-2xl border border-stone-200 bg-white p-2 shadow-sm"><label htmlFor="marketplace-query" className="sr-only">Search products or shops</label><input id="marketplace-query" name="q" defaultValue={query} maxLength={150} className="cp-input min-w-0 border-transparent" type="search" placeholder="Search products or shops" /><button type="submit" className="cp-primary-link shrink-0">Search</button></form>
    {result.error ? <div className="cp-empty"><h2>We couldn’t open the marketplace</h2><p>{result.error}</p><Link href={`/${countryCode}/store`} className="cp-primary-link">Try again</Link></div> : <>
      <div className="mb-6 flex items-center justify-between"><h2 className="text-xl font-semibold tracking-tight">{query ? `Results for “${query}”` : "Explore products"}</h2><p className="text-sm text-stone-500">{result.data!.products.length} products</p></div>
      {result.data!.products.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 xl:grid-cols-4">{result.data!.products.map((product) => <ProductCard key={product.id} product={product} countryCode={countryCode} />)}</div> : <div className="cp-empty"><h3>{query ? "No matches yet" : "Shops are on their way"}</h3><p>{query ? "Try a different product or shop name." : "Products appear here as independent shops are approved and add their catalogue."}</p>{query && <Link className="cp-text-link" href={`/${countryCode}/store`}>Clear search</Link>}</div>}
      {Boolean(result.data!.shops.length) && <section className="mt-14"><h2 className="mb-6 text-xl font-semibold tracking-tight">Discover shops</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{result.data!.shops.map((shop) => <ShopCard key={shop.id} shop={shop} countryCode={countryCode} />)}</div></section>}
    </>}
  </div>
}
