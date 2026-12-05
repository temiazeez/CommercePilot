# CommercePilot Marketplace MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the working CommercePilot single-store starter into a safe, searchable marketplace with public seller shops and a focused seller portal.

**Architecture:** Medusa owns commerce primitives and a custom marketplace module owns seller tenants, membership, approval, and ordering preferences. The Next.js application supplies three deliberate surfaces—anonymous marketplace/shop pages, buyer account/checkout, and protected seller workspace—backed by tenant-scoped APIs.

**Tech Stack:** Medusa 2.21.2, TypeScript, PostgreSQL, Next.js 15.5.24, React 19, Tailwind CSS, Jest, existing Medusa SDK/search adapter.

**Spec:** `docs/superpowers/specs/2026-10-18-marketplace-design.md`

## Global Constraints

- CommercePilot is a marketplace, not a retailer; never use clothes or any product category as its identity.
- Buyers can search and browse without an account; seller access is protected and server-scoped.
- A seller chooses checkout, WhatsApp, or both; checkout starts with a zero platform fee and full seller amount.
- A cart contains products for only one seller at a time.
- Do not expose Medusa Admin as the seller dashboard.
- Keep the UI phone-first, minimal, keyboard-accessible, and without a full-page mega menu.
- Keep the existing dedicated CommercePilot PostgreSQL database separate from n8n.

## Review Focus

- A malicious seller changes the vendor ID in a request: reject access to another seller's records.
- A visitor searches before signing in: return published products and shops without leaking private/suspended sellers.
- A buyer switches shops with an existing cart: require a clear separate-cart choice instead of silently mixing orders.
- A seller enables only one ordering method: public product pages show exactly that method.
- A checkout failure or unavailable shop preserves buyer context and presents a useful next action.

---

## File Structure

- `apps/backend/src/modules/marketplace/*`: vendor, membership, approval, configuration, and enquiry data models/services.
- `apps/backend/src/links/*`: typed Medusa links between vendor records and commerce entities.
- `apps/backend/src/api/store/marketplace/*`: public marketplace/shop/search routes.
- `apps/backend/src/api/seller/*`: authenticated, tenant-scoped seller routes.
- `apps/backend/src/workflows/*`: transactional onboarding, publication, enquiry, and cart ownership workflows.
- `apps/backend/integration-tests/http/*`: API ownership, public visibility, cart, and payment-record tests.
- `apps/storefront/src/modules/marketplace/*`: marketplace search, shop, ordering-method, and cart-boundary UI.
- `apps/storefront/src/modules/seller/*`: seller onboarding/dashboard UI and data clients.
- `apps/storefront/src/app/[countryCode]/*`: public marketplace, shop, login, and seller routes.
- `apps/storefront/src/modules/layout/*` and `src/styles/globals.css`: role-first navigation and shared visual system.

### Task 1: Establish marketplace tenant data and safe links

**Files:**
- Create: `apps/backend/src/modules/marketplace/models/vendor.ts`
- Create: `apps/backend/src/modules/marketplace/models/vendor-user.ts`
- Create: `apps/backend/src/modules/marketplace/models/customer-enquiry.ts`
- Create: `apps/backend/src/modules/marketplace/service.ts`
- Create: `apps/backend/src/modules/marketplace/index.ts`
- Create: `apps/backend/src/links/vendor-product.ts`, `vendor-order.ts`, `vendor-sales-channel.ts`
- Modify: `apps/backend/medusa-config.ts`
- Test: `apps/backend/integration-tests/modules/marketplace.spec.ts`

**Interfaces:**
- Produces: `MarketplaceModuleService`, `Vendor`, `VendorUser`, `CustomerEnquiry`, and vendor-to-product/order/sales-channel links.

- [ ] **Step 1: Write failing module tests** for vendor creation, unique handle, seller membership, and independent vendor records.
- [ ] **Step 2: Run `pnpm test:integration:modules -- marketplace`** and confirm the tests fail because the module is absent.
- [ ] **Step 3: Implement the marketplace module** with `Vendor { id, name, handle, status, whatsapp_number, order_methods, payment_mode, platform_fee_rate }`, `VendorUser`, and `CustomerEnquiry`; set new vendors to pending and platform fee to zero.
- [ ] **Step 4: Define Medusa links** from vendor to product, order, and sales channel, and register the module.
- [ ] **Step 5: Re-run the module tests** and confirm they pass.
- [ ] **Step 6: Commit** `feat: add marketplace vendor module`.

### Task 2: Build seller authentication, onboarding, and tenant guardrails

**Files:**
- Create: `apps/backend/src/api/seller/auth/register/route.ts`
- Create: `apps/backend/src/api/seller/auth/login/route.ts`
- Create: `apps/backend/src/api/seller/onboarding/route.ts`
- Create: `apps/backend/src/api/seller/utils/require-vendor-user.ts`
- Modify: `apps/backend/src/api/middlewares.ts`
- Test: `apps/backend/integration-tests/http/seller-auth.spec.ts`

**Interfaces:**
- Consumes: `MarketplaceModuleService`.
- Produces: `requireVendorUser(request): Promise<{ vendorId: string; userId: string }>` and seller registration/onboarding endpoints.

- [ ] **Step 1: Write failing HTTP tests** for seller registration, protected seller routes, pending status, and a forged vendor ID returning 403.
- [ ] **Step 2: Run `pnpm test:integration:http -- seller-auth`** and confirm failure.
- [ ] **Step 3: Implement seller actor authentication and onboarding**; create a unique sales channel for an approved seller and bind it only from verified server identity.
- [ ] **Step 4: Add route middleware and `requireVendorUser`** so every seller endpoint derives vendor scope from the session, never from client input.
- [ ] **Step 5: Re-run HTTP tests** and confirm pass.
- [ ] **Step 6: Commit** `feat: add seller onboarding and tenant guards`.

### Task 3: Expose safe public marketplace discovery and shops

**Files:**
- Create: `apps/backend/src/api/store/marketplace/route.ts`
- Create: `apps/backend/src/api/store/shops/[handle]/route.ts`
- Create: `apps/backend/src/api/store/marketplace/search/route.ts`
- Modify: `apps/backend/src/search/product.ts`
- Modify: `apps/backend/src/api/middlewares.ts`
- Test: `apps/backend/integration-tests/http/marketplace-public.spec.ts`

**Interfaces:**
- Consumes: approved vendor records and linked published products.
- Produces: public marketplace search and shop payloads containing product, price, availability, and public vendor identity only.

- [ ] **Step 1: Write failing HTTP tests** for anonymous generic search, shop lookup, suspended-vendor exclusion, and zero-result response shape.
- [ ] **Step 2: Run `pnpm test:integration:http -- marketplace-public`** and confirm failure.
- [ ] **Step 3: Implement public routes and search indexing** that filter by vendor approval, product publication, and sales channel.
- [ ] **Step 4: Re-run HTTP tests** and confirm pass.
- [ ] **Step 5: Commit** `feat: add public marketplace and shop discovery`.

### Task 4: Implement seller products, orders, customers, and insights APIs

**Files:**
- Create: `apps/backend/src/api/seller/products/route.ts`
- Create: `apps/backend/src/api/seller/orders/route.ts`
- Create: `apps/backend/src/api/seller/customers/route.ts`
- Create: `apps/backend/src/api/seller/insights/route.ts`
- Create: `apps/backend/src/workflows/create-vendor-product.ts`
- Test: `apps/backend/integration-tests/http/seller-workspace.spec.ts`

**Interfaces:**
- Consumes: `requireVendorUser` and vendor links.
- Produces: tenant-scoped CRUD/read endpoints and `{ views, orders, sales, bestProducts }` insight response.

- [ ] **Step 1: Write failing HTTP tests** for product creation scoped to the caller, product publication, order/customer listing isolation, and seller insight totals.
- [ ] **Step 2: Run `pnpm test:integration:http -- seller-workspace`** and confirm failure.
- [ ] **Step 3: Implement the tenant-scoped routes and product workflow**; do not accept vendor IDs from the browser.
- [ ] **Step 4: Re-run HTTP tests** and confirm pass.
- [ ] **Step 5: Commit** `feat: add seller workspace APIs`.

### Task 5: Add hybrid ordering and one-seller-cart rules

**Files:**
- Create: `apps/backend/src/api/store/shops/[handle]/enquiries/route.ts`
- Create: `apps/backend/src/workflows/assign-cart-vendor.ts`
- Create: `apps/backend/src/api/store/carts/[id]/vendor/route.ts`
- Modify: `apps/backend/src/api/store/marketplace/search/route.ts`
- Test: `apps/backend/integration-tests/http/hybrid-ordering.spec.ts`

**Interfaces:**
- Consumes: public shop payload and cart/vendor links.
- Produces: `assignCartVendor(cartId, vendorId)` which rejects mixed vendor carts; enquiry creation and public `order_methods`/zero-fee payment metadata.

- [ ] **Step 1: Write failing HTTP tests** for checkout-only, WhatsApp-only, both modes, enquiry recording, seller cart assignment, and a second seller being rejected.
- [ ] **Step 2: Run `pnpm test:integration:http -- hybrid-ordering`** and confirm failure.
- [ ] **Step 3: Implement the assignment workflow and ordering APIs** with full seller settlement amount and `platform_fee_amount: 0`.
- [ ] **Step 4: Re-run HTTP tests** and confirm pass.
- [ ] **Step 5: Commit** `feat: add hybrid ordering and seller cart boundary`.

### Task 6: Replace the public storefront with marketplace-first routes and navigation

**Files:**
- Create: `apps/storefront/src/app/[countryCode]/(main)/marketplace/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/shops/[handle]/page.tsx`
- Create: `apps/storefront/src/modules/marketplace/components/marketplace-search/index.tsx`
- Create: `apps/storefront/src/modules/marketplace/components/shop-header/index.tsx`
- Create: `apps/storefront/src/modules/marketplace/components/order-options/index.tsx`
- Modify: `apps/storefront/src/app/[countryCode]/(main)/page.tsx`
- Modify: `apps/storefront/src/modules/layout/templates/nav/index.tsx`
- Modify: `apps/storefront/src/modules/layout/components/side-menu/index.tsx`
- Modify: `apps/storefront/src/styles/globals.css`
- Test: `apps/storefront/src/modules/marketplace/components/__tests__/order-options.test.tsx`

**Interfaces:**
- Consumes: public marketplace/shop APIs.
- Produces: role-entry home, anonymous search, public shop pages, seller-labelled results, and visible ordering actions.

- [ ] **Step 1: Write failing component tests** that show only checkout, only WhatsApp, or both actions from `order_methods`.
- [ ] **Step 2: Run the focused storefront test** and confirm failure.
- [ ] **Step 3: Implement marketplace/shop components and routes**; replace category-led home products with Shop/Start selling entry, remove the obstructive side-menu behaviour, and use accessible actions.
- [ ] **Step 4: Re-run the component test and `pnpm lint`** and confirm pass.
- [ ] **Step 5: Verify `/ng`, `/ng/marketplace`, and a shop route at 375px and desktop** with real browser checks; confirm no menu obscures page content.
- [ ] **Step 6: Commit** `feat: add marketplace storefront experience`.

### Task 7: Build seller onboarding and dashboard UI

**Files:**
- Create: `apps/storefront/src/app/[countryCode]/(main)/sell/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/products/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/orders/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/customers/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/settings/page.tsx`
- Create: `apps/storefront/src/modules/seller/components/dashboard-summary/index.tsx`
- Create: `apps/storefront/src/modules/seller/components/product-form/index.tsx`
- Create: `apps/storefront/src/modules/seller/components/order-method-settings/index.tsx`
- Test: `apps/storefront/src/modules/seller/components/__tests__/order-method-settings.test.tsx`

**Interfaces:**
- Consumes: seller authentication, onboarding, workspace APIs.
- Produces: seller portal with Today, Products, Orders, Customers, Settings, and Insights views.

- [ ] **Step 1: Write failing UI tests** for the order-method setting choices and clear pending-approval state.
- [ ] **Step 2: Run the focused seller UI test** and confirm failure.
- [ ] **Step 3: Implement the simple seller pages** using plain language, visible loading/error states, touch-friendly controls, and a seller-only layout.
- [ ] **Step 4: Re-run the test and `pnpm lint`** and confirm pass.
- [ ] **Step 5: Browser-check seller onboarding, a new product, settings, and each empty state** at mobile and desktop widths.
- [ ] **Step 6: Commit** `feat: add seller portal experience`.

### Task 8: Seed, smoke-test, and document local marketplace operation

**Files:**
- Modify: `apps/backend/src/scripts/seed-demo-products.ts`
- Create: `apps/backend/src/scripts/seed-marketplace-demo.ts`
- Modify: `README.md`
- Create: `docs/marketplace-local-verification.md`
- Test: `apps/backend/integration-tests/http/marketplace-e2e.spec.ts`

**Interfaces:**
- Consumes: all marketplace APIs and vendor fixtures.
- Produces: two approved demo vendors, public products, ordering-method variations, and repeatable local verification steps.

- [ ] **Step 1: Write failing end-to-end HTTP tests** covering anonymous search → seller shop → checkout/chat availability → seller-scoped dashboard data.
- [ ] **Step 2: Run `pnpm test:integration:http -- marketplace-e2e`** and confirm failure.
- [ ] **Step 3: Implement idempotent marketplace demo seeding and concise runbook**; preserve the dedicated CommercePilot database and never modify n8n.
- [ ] **Step 4: Re-run tests, backend lint, storefront lint, and browser smoke checks**; do not run a Next production build concurrently with its development server.
- [ ] **Step 5: Commit** `chore: add marketplace demo and verification guide`.

## Self-review

- Spec coverage: Tasks 1–5 implement tenant data, public discovery, ordering, payment-fee readiness, and server security. Tasks 6–7 implement buyer/seller UX. Task 8 provides reproducible data and journey verification.
- Step scan: every task begins with a failing test and ends with focused verification and a commit.
- Type consistency: `MarketplaceModuleService`, `requireVendorUser`, `assignCartVendor`, and `order_methods` are named once and consumed consistently.
- Review focus coverage: tenant forgery (Task 2/4), anonymous search and seller approval (Task 3), cart switch (Task 5), ordering methods (Tasks 5/6), and unavailable/failure states (Tasks 3/6/8) all have named tests.
- Proportion: the plan locks interfaces and safety boundaries without prescribing component internals or visual implementation line-by-line.
