import {
  authenticate,
  configureStoreSearch,
  defineMiddlewares,
  validateAndTransformBody,
} from '@medusajs/framework/http'

import { SellerOnboardingSchema } from './seller/onboarding/route'
import { SellerProductSchema } from './seller/utils/seller-products'
import { CustomerNoteSchema, SellerSettingsSchema, SellerUploadSchema, ShopReviewSchema } from './seller/utils/seller-schemas'
import { sellerCors } from './seller/utils/seller-cors'

// The product index declares filterable `status` and `sales_channel_ids`, so
// the route narrows it to published products in the key's sales channels.
export default defineMiddlewares({
  routes: [
    { matcher: '/admin/shops*', middlewares: [authenticate('user', ['session', 'bearer'])] },
    { matcher: '/admin/shops/:id', method: ['POST'], middlewares: [validateAndTransformBody(ShopReviewSchema)] },
    { matcher: '/seller/*', middlewares: [sellerCors] },
    { matcher: '/seller/uploads', method: ['POST'], bodyParser: { sizeLimit: '5mb' }, middlewares: [authenticate('seller', ['bearer', 'session']), validateAndTransformBody(SellerUploadSchema)] },
    { matcher: '/seller/settings', middlewares: [authenticate('seller', ['bearer', 'session'])] },
    { matcher: '/seller/settings', method: ['POST'], middlewares: [validateAndTransformBody(SellerSettingsSchema)] },
    { matcher: '/seller/customers', middlewares: [authenticate('seller', ['bearer', 'session'])] },
    { matcher: '/seller/customers', method: ['POST'], middlewares: [validateAndTransformBody(CustomerNoteSchema)] },
    { matcher: '/seller/orders', middlewares: [authenticate('seller', ['bearer', 'session'])] },
    { matcher: '/seller/products*', middlewares: [authenticate('seller', ['bearer', 'session'])] },
    { matcher: '/seller/products', method: ['POST'], middlewares: [validateAndTransformBody(SellerProductSchema)] },
    { matcher: '/seller/products/:id', method: ['POST'], middlewares: [validateAndTransformBody(SellerProductSchema)] },
    {
      method: ['POST'],
      matcher: '/store/search',
      middlewares: [
        configureStoreSearch({
          allowed_indexes: {
            product: true,
          },
        }),
      ],
    },
    {
      matcher: '/seller/onboarding',
      method: ['POST'],
      middlewares: [
        authenticate('seller', ['session', 'bearer'], { allowUnregistered: true }),
        validateAndTransformBody(SellerOnboardingSchema),
      ],
    },
    {
      matcher: '/seller/me',
      method: ['GET'],
      middlewares: [authenticate('seller', ['session', 'bearer'])],
    },
  ],
})
