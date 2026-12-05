import React, { Suspense } from "react"
import Link from "next/link"
import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductActionsWrapper from "./product-actions-wrapper"
import { HttpTypes } from "@medusajs/types"
import type { PublicShop } from "@modules/marketplace/data/public"

type Props = { product: HttpTypes.StoreProduct; region: HttpTypes.StoreRegion; countryCode: string; images: HttpTypes.StoreProductImage[]; shop: PublicShop }

export default function ProductTemplate({ product, region, countryCode, images, shop }: Props) {
  const whatsapp = shop.whatsapp_number?.replace(/\D/g, "").replace(/^0/, "234")
  return <div className="content-container pb-20 pt-8">
    <Link href={`/${countryCode}/shops/${shop.handle}`} className="cp-text-link mb-8 inline-flex min-h-11 text-sm">← Back to {shop.name}</Link>
    <div className="grid items-start gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16" data-testid="product-container">
      <div className="min-w-0 overflow-hidden rounded-2xl bg-stone-100">{images.length ? <ImageGallery images={images} /> : <div className="flex aspect-[4/5] items-center justify-center text-sm text-stone-500">Photo coming soon</div>}</div>
      <div className="min-w-0 lg:sticky lg:top-28">
        <Link href={`/${countryCode}/shops/${shop.handle}`} className="cp-kicker">{shop.name} ↗</Link>
        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl" data-testid="product-title">{product.title}</h1>
        <p className="mt-5 whitespace-pre-line text-base leading-7 text-stone-600" data-testid="product-description">{product.description}</p>
        <div className="mt-8 border-t border-stone-200 pt-7">
          {shop.order_methods.checkout && <Suspense fallback={<ProductActions disabled product={product} region={region} />}><ProductActionsWrapper id={product.id} region={region} /></Suspense>}
          {whatsapp && shop.order_methods.whatsapp && <a className="cp-secondary-link mt-4 w-full" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello, I’m interested in " + product.title)}`}>Ask on WhatsApp ↗</a>}
        </div>
        <div className="mt-8 border-t border-stone-200 pt-6"><h2 className="text-sm font-semibold">Buying from {shop.name}</h2><p className="mt-2 text-sm leading-6 text-stone-600">This product is sold by this independent shop. Confirm delivery details and the shop’s return arrangements before ordering.</p></div>
      </div>
    </div>
  </div>
}
