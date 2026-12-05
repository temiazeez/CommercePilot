"use client"

import { useEffect, useState } from "react"
import { sellerRequest, SellerOrder, naira } from "@modules/seller/data/seller"

export default function OrdersPage() {
  const [orders, setOrders] = useState<SellerOrder[] | null>(null)
  const [error, setError] = useState("")
  useEffect(() => { sellerRequest<{ orders: SellerOrder[] }>("/orders").then((data) => setOrders(data.orders)).catch((caught) => setError(caught.message)) }, [])
  return <><div className="cp-page-heading"><div><p className="cp-kicker">Keep things moving</p><h2>Orders</h2><p>Customer orders, with the details that matter.</p></div></div>
    {error && <p role="alert" className="cp-error">{error}</p>}
    {orders === null ? <p role="status">Loading orders…</p> : !orders.length ? <div className="cp-empty"><h3>Ready for your first order.</h3><p>Orders placed through your shop will appear here.</p></div> : <div className="cp-surface overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-stone-200"><tr>{["Order", "Customer", "Status", "Value"].map((title) => <th key={title} className="p-4 font-medium text-stone-600">{title}</th>)}</tr></thead><tbody>{orders.map((order) => <tr key={order.id} className="border-b border-stone-100"><td className="p-4 font-medium">#{order.display_id}</td><td className="p-4">{order.email}</td><td className="p-4 capitalize">{order.status}</td><td className="p-4 tabular-nums">{naira(Number(order.total))}</td></tr>)}</tbody></table></div>}
  </>
}
