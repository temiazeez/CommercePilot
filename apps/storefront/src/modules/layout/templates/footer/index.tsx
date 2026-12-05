import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function Footer() {
  return (
    <footer className="cp-footer border-t border-stone-200">
      <div className="content-container cp-footer-top"><p>Small shops.<br /><span>Big possibilities.</span></p><div className="cp-footer-links"><LocalizedClientLink href="/store">Discover something <span aria-hidden="true">→</span></LocalizedClientLink><LocalizedClientLink href="/sell?role=seller">Start your shop <span aria-hidden="true">→</span></LocalizedClientLink></div></div>
      <div className="content-container flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <LocalizedClientLink
            href="/"
            className="text-base font-semibold tracking-tight"
          >
            CommercePilot.
          </LocalizedClientLink>
          <p className="mt-2 text-xs text-stone-500">
            Your finds, your business, your way
          </p>
        </div>
        <p className="text-xs text-stone-500">
          © {new Date().getFullYear()} COMMERCEPILOT
        </p>
      </div>
    </footer>
  )
}
