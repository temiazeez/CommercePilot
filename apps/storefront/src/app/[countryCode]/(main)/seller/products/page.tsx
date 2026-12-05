"use client"

import { useCallback, useEffect, useState } from "react"
import CommerceButton from "@modules/common/components/commerce-button"
import ProductForm from "@modules/seller/components/product-form"
import { sellerRequest, SellerProduct, productPrice, naira } from "@modules/seller/data/seller"

export default function ProductsPage() {
  const [products, setProducts] = useState<SellerProduct[] | null>(null)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<SellerProduct | undefined>()
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const load = useCallback(() => sellerRequest<{ products: SellerProduct[] }>("/products").then((data) => setProducts(data.products)).catch((caught) => setError(caught.message)), [])
  useEffect(() => { load() }, [load])
  async function archive(id: string) {
    if (!window.confirm("Hide this product from your shop? It stays in your product list.")) return
    try { await sellerRequest(`/products/${id}`, { method: "DELETE" }); await load(); setNotice("Product hidden from your shop.") } catch (caught) { setError((caught as Error).message) }
  }
  return <>
    <div className="cp-page-heading"><div><p className="cp-kicker">Your catalogue</p><h2>Products</h2><p>Add what you sell. Keep prices and stock clear.</p></div><CommerceButton onClick={() => setAdding(true)}>+ Add product</CommerceButton></div>
    {error && <p role="alert" className="cp-error mb-5">{error}</p>}{notice && <p role="status" className="cp-notice mb-5">{notice}</p>}
    {adding || editing ? <ProductForm key={editing?.id || "new"} product={editing} onCancel={() => { setAdding(false); setEditing(undefined) }} onSaved={() => { setAdding(false); setEditing(undefined); setNotice("Product saved."); load() }} /> : products === null ? <p role="status">Loading products…</p> : products.length === 0 ? <div className="cp-empty"><h3>Your first product starts here.</h3><p>Add something you sell so customers can find it in your shop.</p><CommerceButton onClick={() => setAdding(true)}>Add my first product</CommerceButton></div> : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{products.map((product) => <article key={product.id} className="cp-surface overflow-hidden">
      <div className="flex aspect-[4/3] items-center justify-center bg-stone-100">{product.thumbnail ? <img src={product.thumbnail} alt={product.title} className="h-full w-full object-cover" loading="lazy" /> : <span className="text-sm text-stone-500">No photo yet</span>}</div>
      <div className="p-5"><span className="cp-kicker">{product.status === "published" ? "Ready for your shop" : "Draft"}</span><h3 className="mt-2 font-semibold">{product.title}</h3><p className="mt-2 font-semibold tabular-nums">{naira(productPrice(product))}</p><button className="mt-3 mr-5 min-h-11 text-sm font-medium underline underline-offset-4" onClick={() => setEditing(product)}>Edit product</button>{product.status === "published" && <button onClick={() => archive(product.id)} className="mt-4 min-h-11 text-sm text-stone-600 underline underline-offset-4">Hide from shop</button>}</div>
    </article>)}</div>}
  </>
}
