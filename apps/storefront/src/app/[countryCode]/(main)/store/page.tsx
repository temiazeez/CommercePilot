import { Metadata } from "next"
import Catalogue from "@modules/marketplace/components/catalogue"

export const metadata: Metadata = { title: "Buy | COMMERCEPILOT", description: "Find products from independent shops on COMMERCEPILOT." }

export default async function StorePage({ params, searchParams }: { params: Promise<{ countryCode: string }>; searchParams: Promise<{ q?: string }> }) {
  const { countryCode } = await params
  const { q } = await searchParams
  return <Catalogue countryCode={countryCode} query={typeof q === "string" ? q : ""} />
}
