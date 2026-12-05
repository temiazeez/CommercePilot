import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"

import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  return (
    <div className="flex-1 small:py-12" data-testid="account-page">
      <div className="flex-1 content-container h-full max-w-5xl mx-auto flex flex-col">
        <div className={`grid grid-cols-1 py-8 ${customer ? "small:grid-cols-[240px_1fr]" : ""}`}>
          <div>{customer && <AccountNav customer={customer} />}</div>
          <div className="flex-1">{children}</div>
        </div>
        <div className="pb-8 text-center text-sm text-stone-600"><UnderlineLink href="/store">Keep exploring</UnderlineLink></div>
      </div>
    </div>
  )
}

export default AccountLayout
