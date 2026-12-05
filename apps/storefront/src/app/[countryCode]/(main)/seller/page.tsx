import { redirect } from "next/navigation"

export default async function SellerPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  redirect(`/${countryCode}/sell`)
}
