"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { FormEvent, useRef, useState } from "react"
import CommerceButton from "@modules/common/components/commerce-button"
import CommerceField from "@modules/common/components/commerce-field"
import RoleChooser from "@modules/marketplace/components/role-chooser"
import { validWhatsappNumber } from "@lib/util/whatsapp"

type Audience = "buyer" | "seller" | null
type Mode = "signup" | "signin"
const backend = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"

async function accountRequest(path: string, body: unknown, token?: string) {
  const response = await fetch(`${backend}${path}`, { method: "POST", headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || "We couldn’t complete this. Please try again.")
  return result
}

export default function SellerAccess({ dashboardHref, initialAudience = null, initialMode = "signup" }: { dashboardHref: string; initialAudience?: Audience; initialMode?: Mode }) {
  const router = useRouter()
  const prefix = dashboardHref.split("/seller/")[0]
  const [audience, setAudience] = useState<Audience>(initialAudience)
  const [mode, setMode] = useState<Mode>(initialMode)
  const [step, setStep] = useState<"account" | "shop">("account")
  const [token, setToken] = useState<string | null>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [resumingSetup, setResumingSetup] = useState(false)
  const [shopName, setShopName] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const shopStep = audience === "seller" && mode === "signup" && step === "shop"

  function changeAudience(next: Audience) { setAudience(next); setError(""); setMode("signup") }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true)
    try {
      if (mode === "signin") {
        const login = await accountRequest("/auth/seller/emailpass", { email, password })
        const profile = await fetch(`${backend}/seller/me`, { headers: { authorization: `Bearer ${login.token}` } })
        if (profile.status === 401) {
          setToken(login.token); setResumingSetup(true); setMode("signup"); setStep("shop")
          return
        }
        if (!profile.ok) throw new Error("We couldn’t open your shop. Please try again.")
        sessionStorage.setItem("commercepilot_seller_token", login.token)
        router.push(dashboardHref)
        return
      }
      if (step === "account") {
        if (!validWhatsappNumber(whatsapp)) throw new Error("Enter a valid WhatsApp number, for example 08012345678.")
        if (!token) {
          const registration = await accountRequest("/auth/seller/emailpass/register", { email, password })
          setToken(registration.token)
        }
        setStep("shop")
        setTimeout(() => heading.current?.focus(), 0)
        return
      }
      if (!token) throw new Error("Please create your account first.")
      if (!validWhatsappNumber(whatsapp)) throw new Error("Add your WhatsApp number to finish setting up your shop.")
      await accountRequest("/seller/onboarding", { name: shopName, whatsappNumber: whatsapp }, token)
      const login = await accountRequest("/auth/seller/emailpass", { email, password })
      sessionStorage.setItem("commercepilot_seller_token", login.token)
      router.push(dashboardHref)
    } catch (caught) { setError(caught instanceof Error ? caught.message : "We couldn’t connect. Please try again.") }
    finally { setBusy(false) }
  }

  if (audience === null) return <section className="cp-entry-content w-full max-w-[960px]">
    <div className="cp-entry-heading"><p className="cp-intro-label">Independent shops. Endless possibility.</p><h1 className="cp-hero-title"><span className="cp-title-line">A little discovery.</span><span className="cp-title-line cp-title-accent">A lot of possibility.</span></h1><p className="cp-hero-copy">Find your next favourite, or build your next chapter.<br className="hidden sm:block" /> Your people. Your products. Your way.</p></div>
    <RoleChooser onBuyer={() => changeAudience("buyer")} onSeller={() => changeAudience("seller")} />
    <div className="cp-entry-footnote"><span>Made for independent businesses</span><Link href={`${prefix}/store`} className="cp-inline-arrow">Take a look around <span aria-hidden="true">→</span></Link></div>
  </section>

  if (audience === "buyer") return <section className="w-full max-w-lg">
    <CommerceButton variant="quiet" onClick={() => changeAudience(null)}>← Back</CommerceButton>
    <div className="cp-auth-card mt-5 p-7 sm:p-10"><h1 className="text-3xl font-semibold tracking-[-0.04em]">Start shopping</h1><p className="mt-4 text-base leading-7 text-stone-600">Browse first, sign up when you want to</p>
      <Link href={`${prefix}/store`} className="cp-primary-link mt-7 w-full">Continue as guest <span aria-hidden="true">→</span></Link>
      <div className="my-6 border-t border-stone-200" />
      <p className="text-sm leading-6 text-stone-600">Want to save your details and follow your orders?</p>
      <Link href={`${prefix}/account?view=register`} className="cp-secondary-link mt-4 w-full">Sign up</Link>
      <p className="mt-5 text-center text-sm text-stone-600">Already have an account? <Link className="cp-text-link" href={`${prefix}/account`}>Sign in</Link></p>
    </div>
  </section>

  return <section className="w-full max-w-lg">
    <CommerceButton variant="quiet" disabled={busy} onClick={() => changeAudience(null)}>← Buy or Sell</CommerceButton>
    <div className="cp-auth-card mt-5 p-7 sm:p-10">
      <div className="flex gap-6 border-b border-stone-200" aria-label="Seller account options">{(["signup", "signin"] as Mode[]).map((value) => <button disabled={busy} key={value} aria-pressed={mode === value} onClick={() => { setMode(value); setError(""); if (value === "signup" && !token) setStep("account") }} className={`min-h-12 border-b-2 pb-3 text-sm font-semibold transition-colors ${mode === value ? "border-stone-900 text-stone-950" : "border-transparent text-stone-500 hover:text-stone-950"}`}>{value === "signup" ? "Sign up" : "Sign in"}</button>)}</div>
      <p className="cp-kicker mt-7">{mode === "signin" ? "Sell" : shopStep ? "Step 2 of 2 · Your shop" : "Step 1 of 2 · Your account"}</p>
      {mode === "signup" && <div className="mt-4 flex gap-2" aria-hidden="true"><span className="h-1 flex-1 rounded-full bg-amber-700" /><span className={`h-1 flex-1 rounded-full ${shopStep ? "bg-amber-700" : "bg-stone-200"}`} /></div>}
      <h1 ref={heading} tabIndex={-1} className="mt-3 text-3xl font-semibold tracking-[-0.04em] outline-none">{mode === "signin" ? "Welcome back" : shopStep ? "Name your shop" : "Let’s get you started"}</h1>
      <p className="mt-3 text-sm leading-6 text-stone-600">{mode === "signin" ? "Sign in to keep your shop moving." : shopStep ? "Choose your name. We’ll create your shop link automatically." : "Create your seller account, then set up your shop."}</p>
      <form onSubmit={submit} className="mt-7 space-y-5">
        {shopStep ? <><CommerceField label="Shop name" required minLength={2} maxLength={100} value={shopName} onChange={(event) => setShopName(event.target.value)} autoComplete="organization" placeholder="Your shop name" />{resumingSetup && <CommerceField label="WhatsApp number" required type="tel" autoComplete="tel" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} />}</> : <>
          <CommerceField label="Email address" required type="email" autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setToken(null) }} placeholder="you@example.com" />
          <CommerceField label="Password" required minLength={8} type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => { setPassword(event.target.value); setToken(null) }} hint={mode === "signup" ? "Use at least 8 characters." : undefined} />
          {mode === "signup" && <CommerceField label="WhatsApp number" required type="tel" autoComplete="tel" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} placeholder="0801 234 5678" hint="The number customers can reach you on." />}
        </>}
        {error && <p role="alert" className="cp-error">{error}</p>}
        <CommerceButton type="submit" disabled={busy} className="w-full min-h-12">{busy ? "Please wait…" : mode === "signin" ? "Sign in" : shopStep ? "Create my shop" : "Continue"}{!busy && <span className="ml-3" aria-hidden="true">→</span>}</CommerceButton>
        {shopStep && <CommerceButton variant="quiet" className="w-full" disabled={busy} onClick={() => setStep("account")}>Back to account details</CommerceButton>}
      </form>
    </div>
  </section>
}
