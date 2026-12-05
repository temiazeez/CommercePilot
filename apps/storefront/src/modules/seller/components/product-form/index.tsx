"use client"

import { FormEvent, useState } from "react"
import CommerceButton from "@modules/common/components/commerce-button"
import CommerceField from "@modules/common/components/commerce-field"
import { sellerRequest, SellerProduct, productPrice } from "../../data/seller"

export default function ProductForm({ onSaved, onCancel, product }: { onSaved: () => void; onCancel: () => void; product?: SellerProduct }) {
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState(product?.thumbnail || "")
  async function upload(file?: File) {
    if (!file) return
    if (file.size > 3 * 1024 * 1024) { setError("Choose a photo under 3 MB."); return }
    setUploading(true); setError("")
    try {
      const content = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(",")[1]); reader.onerror = reject; reader.readAsDataURL(file) })
      const result = await sellerRequest<{ file: { url: string } }>("/uploads", { method: "POST", body: JSON.stringify({ content }) })
      setImageUrl(result.file.url)
    } catch (caught) { setError((caught as Error).message || "Photo upload failed. Please try again.") }
    finally { setUploading(false) }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSaving(true); setError("")
    try {
      await sellerRequest(product ? `/products/${product.id}` : "/products", { method: "POST", body: JSON.stringify({ title: form.get("title"), description: form.get("description"), price: Number(form.get("price")), quantity: Number(form.get("quantity")), image_url: form.get("image_url") || undefined, published: form.get("published") === "on" }) })
      onSaved()
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Please try again.") }
    finally { setSaving(false) }
  }
  return <form onSubmit={submit} className="cp-surface space-y-5 p-6 sm:p-8">
    <div><h2 className="text-xl font-semibold tracking-tight">{product ? "Edit product" : "Add a product"}</h2><p className="mt-1 text-sm text-stone-600">A clear photo, a name, and your price. Start there.</p></div>
    <CommerceField name="title" label="Product name" required minLength={2} maxLength={150} defaultValue={product?.title} placeholder="What are you selling?" />
    <div className="grid gap-5 sm:grid-cols-2"><CommerceField name="price" label="Price (₦)" type="number" min="1" step="0.01" required placeholder="60000" defaultValue={product ? productPrice(product) : undefined} /><CommerceField name="quantity" label="Total units in stock" type="number" min="0" step="1" required defaultValue={product?.variants?.[0]?.inventory_items?.[0]?.inventory?.location_levels?.[0]?.stocked_quantity ?? 1} /></div>
    <div><label htmlFor="product-photo" className="block text-sm font-medium text-stone-800">Product photo</label><input id="product-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => upload(event.target.files?.[0])} disabled={uploading || saving} className="mt-2 block min-h-12 w-full rounded-xl border border-dashed border-stone-300 bg-stone-50 p-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-medium" /><p className="mt-2 text-xs text-stone-500">{uploading ? "Uploading your photo…" : "JPG, PNG, or WebP. Up to 3 MB."}</p>{imageUrl && <img src={imageUrl} alt="Product photo preview" className="mt-3 h-28 w-28 rounded-xl object-cover" />}<input name="image_url" type="hidden" value={imageUrl} /></div>
    <label className="block text-sm font-medium text-stone-800">Description<textarea name="description" rows={3} maxLength={5000} className="cp-input mt-2" defaultValue={product?.description || ""} placeholder="Condition, size, colour, or anything a buyer should know." /></label>
    <label className="flex min-h-11 items-center gap-3 text-sm"><input name="published" type="checkbox" defaultChecked={product?.status === "published"} className="h-5 w-5 accent-stone-900" /> Show in my shop when approved</label>
    {error && <p role="alert" className="cp-error">{error}</p>}
    <div className="flex gap-3"><CommerceButton type="submit" disabled={saving || uploading}>{saving ? "Saving product…" : "Save product"}</CommerceButton><CommerceButton variant="quiet" onClick={onCancel} disabled={saving || uploading}>Cancel</CommerceButton></div>
  </form>
}
