import { Metadata } from "next"

import SellerDashboard from "@modules/seller/components/seller-dashboard"

export const metadata: Metadata = {
  title: "Seller workspace | COMMERCEPILOT",
}

export default async function SellerDashboardPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  return <SellerDashboard />
}
