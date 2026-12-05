import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Button, Container, Heading, Text } from "@medusajs/ui"
import { useEffect, useState } from "react"

type Shop = { id: string; name: string; handle: string; status: string; whatsapp_number: string | null }

const ShopsPage = () => {
  const [shops, setShops] = useState<Shop[]>([])
  const [error, setError] = useState("")
  const [busy, setBusy] = useState<string | null>(null)
  async function load() {
    const response = await fetch("/admin/shops", { credentials: "include" })
    if (!response.ok) throw new Error("Could not load shops. Please sign in to admin again.")
    setShops((await response.json()).shops)
  }
  useEffect(() => { load().catch((caught: Error) => setError(caught.message)) }, [])
  async function review(id: string, status: string) {
    setBusy(id); setError("")
    try {
      const response = await fetch(`/admin/shops/${id}`, { method: "POST", credentials: "include", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) })
      if (!response.ok) throw new Error("Could not update this shop. Please try again.")
      await load()
    } catch (caught) { setError((caught as Error).message) } finally { setBusy(null) }
  }
  return <Container><Heading>Marketplace shops</Heading><Text className="mt-2 text-ui-fg-subtle">Review seller details before making their products public.</Text>{error && <Text className="mt-4 text-ui-fg-error" role="alert">{error}</Text>}<div className="mt-6 divide-y">{shops.map((shop) => <div key={shop.id} className="flex flex-wrap items-center justify-between gap-4 py-5"><div><Heading level="h2">{shop.name}</Heading><Text size="small">{shop.handle} · {shop.whatsapp_number || "No WhatsApp number"} · {shop.status}</Text></div><div className="flex gap-2"><Button disabled={busy === shop.id || shop.status === "approved"} onClick={() => review(shop.id, "approved")}>Approve</Button><Button variant="secondary" disabled={busy === shop.id || shop.status === "suspended"} onClick={() => review(shop.id, "suspended")}>Pause shop</Button></div></div>)}</div></Container>
}

export const config = defineRouteConfig({ label: "Marketplace shops" })
export default ShopsPage
