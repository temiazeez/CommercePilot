# CommercePilot marketplace design

## Purpose

CommercePilot is a simple, premium marketplace for Nigerian independent sellers. It gives a seller a shareable online shop, while buyers can search the wider marketplace without creating an account first. The platform is not a retailer and must not make a category, such as clothes, appear to be its own inventory.

## First-release outcomes

- A visitor can choose **Shop** or **Start selling** from the home page.
- A buyer can search all published products and browse public seller shops anonymously.
- A seller gets a public shop URL, an isolated dashboard, and a small CRM: products, orders, customers, and plain-language insights.
- A seller can offer checkout, WhatsApp order, or both.
- Sellers receive the full checkout amount at launch. Payment records retain a zero-valued platform-fee field so automatic fee deduction can be added later without changing storefront or seller workflows.

## Product boundaries

### Buyer marketplace

`/` is a neutral role-entry page, not a product catalogue. **Shop** leads to marketplace search and category discovery; **Start selling** leads to seller sign-up.

Marketplace results show product, price, availability, and seller identity. Public shops live at `/shops/[handle]` and show only the selected seller's inventory, policies, contact route, and enabled order options. Buyer sign-in is optional until checkout, saved details, order history, or support access is needed.

### Seller workspace

`/seller` is a custom seller portal, never the Medusa administrator. Its initial areas are:

- Today: new orders, sales, and products that need attention.
- Products: photo, name, price, quantity, category, publication status.
- Orders: checkout orders and WhatsApp enquiries, with clear statuses.
- Customers: contact details and order history for that seller only.
- Shop settings: shop name, public handle, WhatsApp number, delivery note, and enabled ordering methods.
- Insights: views, orders, sales, and best-performing products.

Seller onboarding includes store identity, handle availability, WhatsApp/contact details, fulfilment note, and approval state. A platform administrator approves or suspends sellers and products when needed.

## Commerce model

Products, shops, customer records, and orders are scoped to exactly one seller. Buyers may search across the marketplace, but a cart holds items from one seller only. Adding an item from another seller prompts the buyer to start a separate cart.

Each seller selects one or both ordering modes:

1. **Checkout**: a buyer places and pays for an order in CommercePilot. The seller receives the full amount in the first release.
2. **WhatsApp**: CommercePilot opens a pre-filled seller WhatsApp message containing product/order context and records an enquiry for follow-up.

Future platform fees are represented in payment/order data as a fee configuration and fee amount, initially zero. Full multi-seller carts, split fulfilment, platform-held balances, automated payouts, and fee collection are explicitly outside the first release.

## Technical architecture

Medusa remains the commerce engine. A custom Marketplace module owns `Vendor` (seller shop), `VendorUser`, ordering preferences, approval status, and seller payment configuration. Links associate a vendor with its products, sales channel, orders, and customers/enquiries. A custom seller actor and protected seller APIs enforce server-side tenant scoping; seller-supplied vendor IDs are never trusted.

The existing Next.js storefront becomes three experiences: public marketplace and shops, buyer account/checkout, and the seller portal. Marketplace search is extended with seller and product fields. Sensitive seller operations go through protected server routes. The existing Medusa admin is reserved for the platform owner.

## Reliability and safety

- Unavailable/suspended shops show a friendly unavailable page.
- Products cannot be ordered when unavailable or out of stock.
- Checkout failure retains the cart and explains what to do next.
- Search has empty states and useful next actions.
- All seller data access is enforced server-side and tested for cross-seller isolation.
- Seller onboarding/approval and product publication states prevent unreviewed stores from appearing publicly.
- Key flows work at phone, tablet, and desktop sizes; search and primary buttons remain keyboard-accessible with visible focus.

## UX direction

Use a light, minimal, content-first layout: readable dark text, restrained warm-gold actions, simple sans-serif UI typography, one obvious action per screen, and no full-page mega menu. Buyers should be able to browse before sign-in; sellers should see plain language rather than enterprise-commerce terms. Avoid category-led hero art and avoid presenting CommercePilot as a clothing shop.

## Acceptance checks

1. Anonymous visitor can search for a generic item and find product and shop results.
2. Seller public shop URL renders only that seller's published products.
3. Seller can create/publish a product and see it in marketplace search after approval rules allow it.
4. Seller can enable checkout, WhatsApp, or both; buyers see only the enabled actions.
5. Cross-seller product, customer, order, and analytics access is rejected server-side.
6. One-seller cart behaviour is explained and preserved when a buyer changes shops.
7. Checkout payment records show full seller amount and a zero platform fee.
8. Core buyer and seller journeys pass automated route/API checks and responsive browser checks.
