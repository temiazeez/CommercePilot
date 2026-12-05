"use client"

type RoleChooserProps = {
  onBuyer: () => void
  onSeller: () => void
}

export default function RoleChooser({ onBuyer, onSeller }: RoleChooserProps) {
  return (
    <div className="cp-role-grid grid gap-4 sm:grid-cols-2 sm:gap-5">
      <button type="button" onClick={onBuyer} className="cp-role-card cp-role-buy">
        <span className="cp-role-topline">For the things you love</span>
        <span className="cp-scene" aria-hidden="true">
          <span className="cp-bag cp-bag-back"><span className="cp-bag-handle" />cp.</span>
          <span className="cp-bag cp-bag-front"><span className="cp-bag-handle" /><span className="cp-bag-star">✳</span></span>
          <span className="cp-scene-star">✦</span>
        </span>
        <span className="cp-role-title">Find your thing.</span>
        <span className="cp-role-description">
          Find your next favourite from independent shops.
        </span>
        <span className="cp-role-bottom">
          <span>Explore the marketplace</span>
          <span aria-hidden="true">→</span>
        </span>
      </button>
      <button type="button" onClick={onSeller} className="cp-role-card cp-role-sell">
        <span className="cp-role-topline">For the business you believe in</span>
        <span className="cp-scene" aria-hidden="true">
          <span className="cp-mini-shop">
            <span className="cp-mini-shop-bar"><i /><i /><i /><span>your shop</span></span>
            <span className="cp-mini-shop-awning" />
            <span className="cp-mini-shop-name">Something yours.</span>
            <span className="cp-mini-shop-products"><i /><i /><i /></span>
            <span className="cp-mini-shop-line" />
          </span>
          <span className="cp-shop-sticker">Open for<br />possibility</span>
          <span className="cp-scene-star">✦</span>
        </span>
        <span className="cp-role-title">Make it yours.</span>
        <span className="cp-role-description">
          Put your products out there with a shop of your own.
        </span>
        <span className="cp-role-bottom">
          <span>Create your shop</span>
          <span aria-hidden="true">→</span>
        </span>
      </button>
    </div>
  )
}
