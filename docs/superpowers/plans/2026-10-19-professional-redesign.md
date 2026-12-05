# CommercePilot Professional Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a simple, premium, accessible buyer and seller marketplace experience with real marketplace boundaries.

**Architecture:** Keep Medusa v2 as the commerce core and add a thin marketplace API layer for approved public shops and seller-scoped management. Rebuild the Next.js App Router presentation from reusable CommercePilot primitives, so buyer pages, seller onboarding, and the seller workspace share the same tokens and interaction rules.

**Tech Stack:** Medusa v2, PostgreSQL, Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3, Jest.

**Spec:** `docs/superpowers/specs/2026-10-19-professional-redesign-design.md`

## Global Constraints

- Preserve the existing dedicated CommercePilot PostgreSQL database and the Medusa `marketplace` module.
- Use Inter, `#FAFAF9` canvas, `#1C1917` ink, `#FFFFFF` surfaces, and `#A16207` as the only action accent.
- Do not introduce a UI library or animation dependency; motion is limited to 150–250ms state feedback and respects `prefers-reduced-motion`.
- Buyer accounts remain optional for discovery and checkout; seller authentication stays under the `seller` actor.
- Only approved vendors and their published products are publicly discoverable.
- Each seller route verifies vendor membership; cart operations retain the MVP one-seller-per-cart constraint.
- Controls are at least 44px high, keyboard-focusable, labelled, and meet 4.5:1 normal-text contrast.
- Validate key views at 375px, 768px, 1024px, and 1440px.

## Review Focus

- A buyer who never creates an account can enter from Buyer, search/browse, add an item, and reach checkout.
- A seller who signs in never sees setup fields; a new seller cannot skip the required WhatsApp number.
- Shop-name punctuation, duplicate names, and case variation yield a readable unique link without user-supplied slugs.
- A pending or suspended shop/product never appears on marketplace search or its public URL.
- A seller cannot view or mutate another seller's products, orders, customer notes, or settings.

---

## File Structure

| Area | Files | Responsibility |
| --- | --- | --- |
| Design primitives | `apps/storefront/src/styles/globals.css`, `modules/common/components/commerce-*` | tokens, buttons, fields, status, feedback |
| Navigation and entry | `modules/layout/templates/nav`, `modules/layout/components/side-menu`, `modules/marketplace/components/role-chooser` | compact header, bounded menu, Buyer/Seller decision |
| Public marketplace | `apps/backend/src/api/store/marketplace/*`, `apps/storefront/src/modules/marketplace/*`, public page routes | approved shops/products, guest discovery, shop URLs |
| Seller APIs | `apps/backend/src/api/seller/*`, `src/workflows/*` | scoped product/order/customer/settings operations |
| Seller workspace | `apps/storefront/src/app/[countryCode]/(main)/seller/*`, `modules/seller/*` | dashboard, products, orders, customers, settings |
| Existing buyer surfaces | `modules/home`, `modules/store`, `modules/products`, `modules/cart`, `modules/checkout` | coherent buyer presentation |

### Task 1: Establish CommercePilot design primitives

**Files:**
- Modify: `apps/storefront/src/styles/globals.css`
- Create: `apps/storefront/src/modules/common/components/commerce-button/index.tsx`
- Create: `apps/storefront/src/modules/common/components/commerce-field/index.tsx`
- Create: `apps/storefront/src/modules/common/components/status-pill/index.tsx`

**Interfaces:**
- Produces: `CommerceButton`, `CommerceField`, and `StatusPill` used by Tasks 2–7.

- [ ] **Step 1: Write component tests or Storybook-free render tests for `CommerceButton` and `CommerceField` accessibility contracts.**

  Assert a supplied label is visible, a disabled button has `disabled`, and an error is connected to its field.

- [ ] **Step 2: Run the new tests and verify they fail because the primitives do not exist.**

- [ ] **Step 3: Add semantic tokens and implement the primitives.**

  Use Inter only, semantic CSS variables from the spec, 44px minimum controls, visible focus rings, inline errors, and reduced-motion-safe transitions.

- [ ] **Step 4: Run the primitive tests and storefront type check.**

- [ ] **Step 5: Commit.**

  `git commit -m "feat: add CommercePilot design primitives"`

### Task 2: Replace global navigation and make the role choice a first-class entry

**Files:**
- Modify: `apps/storefront/src/modules/layout/templates/nav/index.tsx`
- Modify: `apps/storefront/src/modules/layout/components/side-menu/index.tsx`
- Modify: `apps/storefront/src/app/[countryCode]/(main)/sell/page.tsx`
- Modify: `apps/storefront/src/modules/seller/components/seller-access/index.tsx`
- Create: `apps/storefront/src/modules/marketplace/components/role-chooser/index.tsx`

**Interfaces:**
- Consumes: Task 1 primitives.
- Produces: `RoleChooser` with buyer guest/account and seller sign-up/sign-in paths.

- [ ] **Step 1: Write tests for role-choice labels and destination links.**

  Assert Buyer exposes guest browsing and account access, Seller exposes sign-up and sign-in, and no full-page overlay is rendered by default.

- [ ] **Step 2: Run the tests and verify they fail against the current navigation.**

- [ ] **Step 3: Implement `RoleChooser` and a compact header/mobile menu.**

  Keep the menu panel bounded to its content, expose `aria-expanded`, restore focus on close, and remove Medusa starter copy from visible navigation.

- [ ] **Step 4: Rebuild seller access around the shared fields.**

  Preserve the two-step seller sign-up and make seller sign-in email/password only; buyer links remain separate.

- [ ] **Step 5: Run targeted tests, test keyboard focus manually, and commit.**

  `git commit -m "feat: simplify buyer and seller entry"`

### Task 3: Add approved-shop public discovery APIs

**Files:**
- Create: `apps/backend/src/api/store/marketplace/shops/route.ts`
- Create: `apps/backend/src/api/store/marketplace/shops/[handle]/route.ts`
- Create: `apps/backend/src/api/store/marketplace/search/route.ts`
- Create: `apps/backend/src/api/store/marketplace/__tests__/public-discovery.unit.spec.ts`
- Modify: `apps/backend/src/api/middlewares.ts`

**Interfaces:**
- Consumes: `MARKETPLACE_MODULE`, product/vendor links, vendor status.
- Produces: `GET /store/marketplace/shops`, `GET /store/marketplace/shops/:handle`, and `GET /store/marketplace/search?q=`.

- [ ] **Step 1: Write failing tests for public discovery policy.**

  Assert an approved vendor is returned, pending/suspended vendors are absent, and blank search returns a validation error.

- [ ] **Step 2: Run the tests and verify they fail because the routes do not exist.**

- [ ] **Step 3: Implement the three store routes with published-product and approved-vendor filters.**

  Return only fields needed by cards: shop name/handle, product title/handle/thumbnail/price, and ordering capabilities.

- [ ] **Step 4: Register query validation middleware and run backend tests/type check.**

- [ ] **Step 5: Commit.**

  `git commit -m "feat: add public marketplace discovery"`

### Task 4: Build the buyer marketplace home, search, and public shop experience

**Files:**
- Modify: `apps/storefront/src/app/[countryCode]/(main)/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/shops/[handle]/page.tsx`
- Create: `apps/storefront/src/modules/marketplace/data/public.ts`
- Create: `apps/storefront/src/modules/marketplace/components/marketplace-search/index.tsx`
- Create: `apps/storefront/src/modules/marketplace/components/shop-card/index.tsx`
- Modify: `apps/storefront/src/modules/home/components/hero/index.tsx`
- Modify: `apps/storefront/src/modules/home/components/featured-products/index.tsx`

**Interfaces:**
- Consumes: Task 3 public API response types.
- Produces: guest-friendly marketplace homepage, search state, and `/shops/[handle]`.

- [ ] **Step 1: Write failing data-function tests using response fixtures.**

  Assert empty results map to an intentional empty state and that price/product cards render only the API fields.

- [ ] **Step 2: Run tests and verify the marketplace data layer is absent.**

- [ ] **Step 3: Implement `listMarketplaceShops`, `searchMarketplaceProducts`, and `getMarketplaceShop`.**

- [ ] **Step 4: Replace retailer-like home copy with marketplace search and category/product sections.**

  Do not feature a clothing collection as the platform identity. Use guest checkout as the primary buyer path.

- [ ] **Step 5: Implement the public shop page and run route-level browser checks at 375px and 1440px.**

- [ ] **Step 6: Commit.**

  `git commit -m "feat: build public marketplace discovery"`

### Task 5: Add seller-scoped management APIs

**Files:**
- Create: `apps/backend/src/api/seller/products/route.ts`
- Create: `apps/backend/src/api/seller/products/[id]/route.ts`
- Create: `apps/backend/src/api/seller/orders/route.ts`
- Create: `apps/backend/src/api/seller/customers/route.ts`
- Create: `apps/backend/src/api/seller/settings/route.ts`
- Create: `apps/backend/src/api/seller/__tests__/seller-scope.unit.spec.ts`
- Modify: `apps/backend/src/api/middlewares.ts`

**Interfaces:**
- Consumes: `resolveVendorScope(actorId, memberships)` and marketplace links.
- Produces: seller-only product CRUD, order list, customer notes list/create, and shop settings read/update.

- [ ] **Step 1: Write failing scope tests.**

  Assert a membership can read/update only its vendor records, a foreign product returns 404, and a missing membership returns 401.

- [ ] **Step 2: Run the tests and verify they fail because the APIs do not exist.**

- [ ] **Step 3: Implement seller route helpers that resolve the actor to one vendor before every query/mutation.**

- [ ] **Step 4: Implement the API routes and validate each request body with Zod.**

  Product input covers title, price, inventory, image URL, and published state; settings covers name, WhatsApp, and enabled order methods.

- [ ] **Step 5: Run the full backend suite, type check, and API smoke checks with two sellers.**

- [ ] **Step 6: Commit.**

  `git commit -m "feat: add seller management APIs"`

### Task 6: Build the seller workspace

**Files:**
- Modify: `apps/storefront/src/app/[countryCode]/(main)/seller/dashboard/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/products/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/orders/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/customers/page.tsx`
- Create: `apps/storefront/src/app/[countryCode]/(main)/seller/settings/page.tsx`
- Create: `apps/storefront/src/modules/seller/components/seller-shell/index.tsx`
- Create: `apps/storefront/src/modules/seller/components/product-form/index.tsx`
- Create: `apps/storefront/src/modules/seller/components/customer-note-form/index.tsx`
- Create: `apps/storefront/src/modules/seller/data/seller.ts`

**Interfaces:**
- Consumes: Task 1 primitives and Task 5 seller APIs.
- Produces: responsive seller dashboard with Today, Products, Orders, Customers, and Settings.

- [ ] **Step 1: Write failing component/data tests for pending status and seller empty states.**

  Assert a pending shop does not expose a false “live” state, an empty product list offers Add product, and a dashboard fetch without token returns to seller sign-in.

- [ ] **Step 2: Run the tests and verify the new seller pages do not exist.**

- [ ] **Step 3: Implement `SellerShell` with responsive navigation and explicit current-page state.**

- [ ] **Step 4: Implement dashboard metrics, product form/list, orders list, customer notes, and settings form.**

  Give every empty state one action. Preserve loading, success, and error feedback around mutations.

- [ ] **Step 5: Run targeted tests and manual seller sign-up → dashboard → product creation checks.**

- [ ] **Step 6: Commit.**

  `git commit -m "feat: build seller workspace"`

### Task 7: Restyle existing buyer commerce surfaces and close accessibility gaps

**Files:**
- Modify: `apps/storefront/src/modules/store/templates/index.tsx`
- Modify: `apps/storefront/src/modules/products/templates/index.tsx`
- Modify: `apps/storefront/src/modules/cart/templates/index.tsx`
- Modify: `apps/storefront/src/modules/checkout/templates/checkout-form/index.tsx`
- Modify: `apps/storefront/src/modules/layout/templates/footer/index.tsx`
- Modify: `apps/storefront/src/modules/common/components/interactive-link/index.tsx`

**Interfaces:**
- Consumes: Task 1 token/primitives and Task 4 buyer components.
- Produces: one coherent buyer experience from search to checkout.

- [ ] **Step 1: Write focused regression tests for guest cart/checkout navigation and accessible controls.**

  Assert cart links retain locale, checkout controls retain visible labels, and icon-only controls have an accessible name.

- [ ] **Step 2: Run tests and verify current starter components violate the expected presentation/accessibility contract.**

- [ ] **Step 3: Apply the shared component system to store, product, cart, checkout, and footer surfaces.**

  Retire Medusa-branded visible copy and retailer claims while preserving all existing cart and payment behavior.

- [ ] **Step 4: Run desktop/mobile browser checks for guest browse → cart → checkout.**

- [ ] **Step 5: Commit.**

  `git commit -m "feat: unify buyer commerce experience"`

### Task 8: Run visual, accessibility, and integration verification

**Files:**
- Create: `docs/verification/2026-10-19-professional-redesign.md`
- Modify: only defects found in Tasks 1–7.

**Interfaces:**
- Consumes: all completed application routes and tests.
- Produces: evidence-backed verification record.

- [ ] **Step 1: Run backend Jest suite and backend TypeScript check.**

- [ ] **Step 2: Resolve existing storefront TypeScript baseline errors in `cart.ts`, product rail, and language select, then run a clean storefront type check and production build.**

- [ ] **Step 3: Use browser checks at 375px, 768px, 1024px, and 1440px.**

  Cover Buyer guest/account choice, Seller sign-up/sign-in, pending seller dashboard, public approved shop, product search, cart, and checkout.

- [ ] **Step 4: Check keyboard-only navigation, focus visibility, and reduced-motion behavior.**

- [ ] **Step 5: Record commands, results, routes, and remaining non-blocking gaps in the verification document.**

- [ ] **Step 6: Commit.**

  `git commit -m "docs: verify CommercePilot redesign"`

## Self-review

- Spec coverage: Tasks 1–2 implement foundations and the Buyer/Seller choice; Tasks 3–4 cover approved public discovery; Tasks 5–6 cover seller scope and workspace; Task 7 aligns existing buyer commerce pages; Task 8 verifies all explicit quality requirements.
- Step scan: Each task has a red/green test cycle, a bounded production change, a verification command/check, and a commit.
- Type consistency: public API functions are isolated in `modules/marketplace/data/public.ts`; seller API functions are isolated in `modules/seller/data/seller.ts`; only these layers consume raw HTTP responses.
- Review Focus coverage: guest browsing is Task 4/7; signup and WhatsApp are Task 2; generated links are Task 3 plus existing module tests; public visibility is Task 3; seller ownership is Task 5.
- Proportion: the plan specifies interfaces and proof, not component implementation bodies.
