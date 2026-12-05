import { Suspense } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"

export default function Nav() {
  return <header className="cp-site-header sticky top-0 z-40 border-b border-stone-200 backdrop-blur-md"><nav aria-label="Main navigation" className="content-container flex min-h-[76px] flex-wrap items-center justify-between gap-x-2 gap-y-0 py-2 min-[400px]:h-[76px] min-[400px]:flex-nowrap min-[400px]:py-0 sm:gap-4">
    <LocalizedClientLink href="/" className="cp-wordmark inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-base font-semibold tracking-tight sm:text-lg" data-testid="nav-store-link">CommercePilot<span className="cp-wordmark-dot" aria-hidden="true">.</span></LocalizedClientLink>
    <div className="flex w-full shrink-0 items-center justify-between gap-1 whitespace-nowrap text-xs text-stone-600 min-[400px]:w-auto sm:gap-6 sm:text-sm">
      <LocalizedClientLink href="/store" className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-stone-950">Buy</LocalizedClientLink>
      <LocalizedClientLink href="/sell?role=seller" className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-stone-950">Sell</LocalizedClientLink>
      <LocalizedClientLink href="/account" data-testid="nav-account-link" className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-stone-950">Account</LocalizedClientLink>
      <Suspense fallback={<LocalizedClientLink href="/cart" className="inline-flex min-h-11 items-center">Cart (0)</LocalizedClientLink>}><CartButton /></Suspense>
    </div>
  </nav></header>
}
