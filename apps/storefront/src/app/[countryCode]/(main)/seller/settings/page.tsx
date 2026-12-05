"use client"

import { FormEvent, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import CommerceButton from "@modules/common/components/commerce-button"
import CommerceField from "@modules/common/components/commerce-field"
import { sellerRequest, SellerShop } from "@modules/seller/data/seller"

export default function SettingsPage() {
  const { countryCode } = useParams()
  const [shop, setShop] = useState<SellerShop | null>(null)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  useEffect(() => { sellerRequest<{ shop: SellerShop }>("/settings").then((data) => setShop(data.shop)).catch((caught) => setError(caught.message)) }, [])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("")
    const form = new FormData(event.currentTarget)
    try { const result = await sellerRequest<{ shop: SellerShop }>("/settings", { method: "POST", body: JSON.stringify({ name: form.get("name"), whatsapp_number: form.get("whatsapp_number"), order_methods: { checkout: form.get("checkout") === "on", whatsapp: form.get("whatsapp") === "on" } }) }); setShop(result.shop); setMessage("Your shop settings have been saved.") } catch (caught) { setError((caught as Error).message) } finally { setBusy(false) }
  }
  return <><div className="cp-page-heading"><div><p className="cp-kicker">Make it yours</p><h2>Shop settings</h2><p>Your details and how you receive orders.</p></div></div>
    {error && <p role="alert" className="cp-error mb-5">{error}</p>}{message && <p role="status" className="cp-notice mb-5">{message}</p>}
    {shop && <form onSubmit={submit} className="cp-surface max-w-2xl space-y-6 p-6 sm:p-8"><CommerceField name="name" label="Shop name" defaultValue={shop.name} required minLength={2} /><CommerceField name="whatsapp_number" label="WhatsApp number" defaultValue={shop.whatsapp_number || ""} required type="tel" />
      <div className="rounded-xl bg-stone-50 p-4"><p className="text-sm font-medium">Your shop link</p><p className="mt-2 break-all text-sm text-stone-600">{typeof window !== "undefined" ? window.location.origin : ""}/{countryCode}/shops/{shop.handle}</p><p className="mt-2 text-xs leading-5 text-stone-500">Your link stays the same when you update your shop name.</p></div>
      <fieldset><legend className="text-sm font-semibold">How should customers order?</legend><label className="mt-3 flex min-h-11 items-center gap-3 text-sm"><input name="checkout" type="checkbox" defaultChecked={shop.order_methods.checkout} className="h-5 w-5 accent-stone-900" /> Online checkout</label><label className="flex min-h-11 items-center gap-3 text-sm"><input name="whatsapp" type="checkbox" defaultChecked={shop.order_methods.whatsapp} className="h-5 w-5 accent-stone-900" /> WhatsApp</label></fieldset>
      <CommerceButton type="submit" disabled={busy}>{busy ? "Saving…" : "Save changes"}</CommerceButton>
    </form>}
  </>
}
