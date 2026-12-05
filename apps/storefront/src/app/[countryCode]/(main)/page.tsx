import { Metadata } from "next"
import SellerAccess from "@modules/seller/components/seller-access"

export const metadata: Metadata = { title: "COMMERCEPILOT | Buy or sell your way", description: "Shop from independent sellers or create your own online shop." }

export default async function Home({ params }: { params: Promise<{ countryCode: string }> }) {
  const { countryCode } = await params
  return <div className="cp-entry-wrap"><SellerAccess dashboardHref={`/${countryCode}/seller/dashboard`} /></div>
}
