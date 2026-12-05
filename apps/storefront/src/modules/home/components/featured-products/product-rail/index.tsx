import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
      limit: 4,
    },
  })

  if (!pricedProducts) {
    return null
  }

  return (
    <div className="content-container py-14 small:py-24">
      <div className="mb-9 flex items-end justify-between border-b border-stone-200 pb-4 small:mb-11">
        <div>
          <p className="cp-eyebrow mb-2 text-stone-500">Featured</p>
          <Text className="font-serif text-3xl tracking-[-0.035em] text-stone-900">{collection.title}</Text>
        </div>
        <InteractiveLink className="cp-link text-sm text-stone-700" href={`/collections/${collection.handle}`}>
          View all
        </InteractiveLink>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 small:grid-cols-4 small:gap-x-6">
        {pricedProducts &&
          pricedProducts.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} isFeatured />
            </li>
          ))}
      </ul>
    </div>
  )
}
