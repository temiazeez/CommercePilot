import { Metadata } from "next"

import SellerAccess from "@modules/seller/components/seller-access"

export const metadata: Metadata = {
  title: "Sell on COMMERCEPILOT",
  description: "Create and manage your COMMERCEPILOT shop.",
}

export default async function SellPage(props: {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{ role?: string; mode?: string }>
}) {
  const { countryCode } = await props.params
  const { role, mode } = await props.searchParams

  return (
    <div className="cp-entry-wrap">
      <SellerAccess dashboardHref={`/${countryCode}/seller/dashboard`} initialAudience={role === "seller" ? "seller" : role === "buyer" ? "buyer" : null} initialMode={mode === "signin" ? "signin" : "signup"} />
    </div>
  )
}
