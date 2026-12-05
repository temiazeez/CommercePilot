"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { sellerRequest, SellerOrder, SellerProduct, naira } from "../../data/seller"

export default function SellerDashboard() {
  const { countryCode } = useParams()
  const [data, setData] = useState<{ products: SellerProduct[]; orders: SellerOrder[] } | null>(null)
  const [error, setError] = useState("")
  useEffect(() => {
    Promise.all([sellerRequest<{ products: SellerProduct[] }>("/products"), sellerRequest<{ orders: SellerOrder[] }>("/orders")])
      .then(([products, orders]) => setData({ products: products.products, orders: orders.orders })).catch((caught) => setError(caught.message))
  }, [])
  return <>
    <div className="cp-page-heading"><div><p className="cp-kicker">A little clarity for your day</p><h2>Today</h2><p>Everything your shop needs, in one place.</p></div></div>
    {error && <p role="alert" className="cp-error">{error}</p>}
    <div className="grid gap-4 sm:grid-cols-3">{[["Products", data?.products.length.toString()], ["Orders", data?.orders.length.toString()], ["Order value", data ? naira(data.orders.filter((order) => order.status !== "canceled").reduce((sum, order) => sum + Number(order.total || 0), 0)) : undefined]].map(([label, value]) => <article className="cp-surface p-6" key={label}><p className="text-sm text-stone-600">{label}</p><p className="mt-4 text-3xl font-semibold tracking-tight tabular-nums">{value ?? "—"}</p></article>)}</div>
    <div className="cp-surface mt-6 flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="text-xl font-semibold tracking-tight">Make your shop feel like you.</h3><p className="mt-2 max-w-lg text-sm leading-6 text-stone-600">Start with a few great products. Clear photos and useful descriptions help customers buy with confidence.</p></div><Link href={`/${countryCode}/seller/products`} className="cp-primary-link shrink-0">Manage products <span aria-hidden="true">→</span></Link></div>
  </>
}
