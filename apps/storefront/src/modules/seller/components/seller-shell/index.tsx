"use client"

import Link from "next/link"
import { useParams, usePathname, useRouter } from "next/navigation"
import { ReactNode, useEffect, useState } from "react"
import StatusPill from "@modules/common/components/status-pill"
import { sellerRequest, SellerShop } from "../../data/seller"

const sections = [["Today", "dashboard"], ["Products", "products"], ["Orders", "orders"], ["Customers", "customers"], ["Settings", "settings"]]

export default function SellerShell({ children }: { children: ReactNode }) {
  const { countryCode } = useParams()
  const pathname = usePathname()
  const router = useRouter()
  const [shop, setShop] = useState<SellerShop | null>(null)
  const [error, setError] = useState("")
  useEffect(() => {
    if (!sessionStorage.getItem("commercepilot_seller_token")) {
      router.replace(`/${countryCode}/sell?role=seller&mode=signin`)
      return
    }
    sellerRequest<{ shop: SellerShop }>("/me").then((data) => setShop(data.shop)).catch((caught) => setError(caught.message))
  }, [countryCode, router])

  return <div className="cp-workspace">
    <aside className="cp-workspace-nav">
      <p className="cp-kicker">Your shop</p>
      <h1 className="mt-2 break-words text-xl font-semibold tracking-tight">{shop?.name || "Seller workspace"}</h1>
      {shop && <div className="mt-3"><StatusPill status={shop.status === "approved" ? "live" : shop.status === "suspended" ? "attention" : "pending"} /></div>}
      <nav aria-label="Seller navigation" className="mt-7 flex flex-wrap gap-1 lg:flex-col">
        {sections.map(([label, slug]) => <Link key={slug} href={`/${countryCode}/seller/${slug}`} aria-current={pathname.endsWith(slug) ? "page" : undefined} className={`cp-workspace-link ${pathname.endsWith(slug) ? "is-active" : ""}`}>{label}</Link>)}
      </nav>
      {shop?.status === "approved" && <Link className="cp-text-link mt-6 inline-flex min-h-11 items-center text-sm" href={`/${countryCode}/shops/${shop.handle}`}>View public shop <span aria-hidden="true">↗</span></Link>}
      <button className="mt-6 block min-h-11 text-sm text-stone-600 hover:text-stone-950" onClick={() => { sessionStorage.removeItem("commercepilot_seller_token"); router.replace(`/${countryCode}/sell?role=seller&mode=signin`) }}>Sign out</button>
    </aside>
    <div className="min-w-0">
      {error ? <div className="cp-surface p-6"><p role="alert">{error}</p><Link className="cp-text-link mt-4 inline-block" href={`/${countryCode}/sell?role=seller&mode=signin`}>Seller sign in</Link></div> : !shop ? <p className="p-8 text-stone-600" role="status">Opening your workspace…</p> : <>
        {shop.status !== "approved" && <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-950">{shop.status === "pending" ? "Your shop is being reviewed. You can prepare products here; buyers will see them when your shop is approved." : "Your shop is paused. Contact support before sharing it with buyers."}</div>}
        {children}
      </>}
    </div>
  </div>
}
