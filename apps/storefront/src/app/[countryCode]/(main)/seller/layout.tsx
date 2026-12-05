import SellerShell from "@modules/seller/components/seller-shell"

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return <div className="content-container py-8 lg:py-12"><SellerShell>{children}</SellerShell></div>
}
