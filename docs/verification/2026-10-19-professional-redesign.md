# CommercePilot redesign verification — 19 October 2026

## Delivered locally

The updated site is running at http://localhost:8001/ng from a successful production storefront build. Medusa remains running locally on port 9000. Work stayed in the original checkout; no worktree, push, deployment, or external payment was made.

- Buy / Sell entry, guest browsing, separate buyer account access, seller signup and sign-in.
- Required WhatsApp, two-step seller setup, automatically generated shop links and interrupted-signup recovery.
- Seller workspace: Today, Products, Orders, Customers and Settings.
- Real product creation/editing, stock and NGN prices, local photo upload, customer notes and order-method settings.
- Approved public shops, product search, direct product pages, seller-specific WhatsApp links and guest cart/checkout entry.
- Server-side seller ownership checks, approval visibility and one-shop-per-cart enforcement.
- Admin shop review API and dashboard extension. Its code/type checks pass; the admin UI was not exercised using an authenticated administrator session.

Backend implementation: `e9730c0`. Storefront implementation: `c5dcd09`.

## Visual direction

Original warm-neutral compositions, Inter typography, balanced headings, equal-height Buy/Sell cards, original SVG illustrations, restrained hover feedback, clear form labels, progress steps and compact direct navigation. UI/UX skill guidance informed text balance, focus, responsive geometry and reduced motion. No new UI/animation dependency was installed.

References inspected for hierarchy and composition, not copied assets or templates:

- [FLEEK marketplace Figma Community preview](https://www.figma.com/community/file/1509107652560364956/fleek-marketplace-b2c-storefront-starter), published by the Mercur/Rigby team. The public preview was viewed in the browser; no private Figma file was imported or changed.
- [Mercur's reference description](https://www.mercurjs.com/updates/figma-design-system-for-b2c-marketplace).
- [COS](https://www.cos.com/en-ww) and [SSENSE](https://www.ssense.com/en-us), for restrained commerce hierarchy rather than their clothing identity.

Previews: [desktop](screenshots/commercepilot-desktop.png), [mobile](screenshots/commercepilot-mobile.png).

## Automated evidence

Use the repository's pinned package manager through `corepack.cmd pnpm@10.11.1`.

| Check | Result |
| --- | --- |
| Backend `exec tsc --noEmit -p tsconfig.json` | Passed |
| Backend Jest, `TEST_TYPE=unit`, `--silent --runInBand --forceExit` | 7 suites, 23 tests passed |
| Backend `exec medusa lint` | 0 errors; 2 existing seed-price warnings in `initial-data-seed.ts` |
| Admin `exec tsc -p src/admin/tsconfig.json` | Passed |
| Storefront `exec tsc --noEmit --incremental false` | Passed |
| Storefront `build` | Passed, including TypeScript validity checks and route generation |
| `git diff --check` | Passed |
| Docker CommercePilot PostgreSQL | Healthy; dedicated existing database preserved; n8n left untouched |

The storefront build still skips ESLint under its existing configuration. A successful build is not a claim that a standalone storefront lint pass ran.

Live integration command from `apps/backend`:

```powershell
corepack.cmd pnpm@10.11.1 exec medusa exec ./src/scripts/verify-marketplace.ts
```

Final result: `MARKETPLACE VERIFICATION PASSED: registration, onboarding, photo upload/gallery edit, seller isolation, notes, settings, approval, direct product/search, guest cart, mixed-seller rejection, paused-shop rejection.`

This uses two generated local test sellers. It verifies foreign product edits/hides are rejected, customer notes do not cross seller scope, pending products are absent on the core store endpoint, approved products are discoverable, direct URLs work, mixed-shop carts are rejected, and paused product URLs return 404. Generated shops are returned to pending in `finally`; synthetic pending test records and uploaded test images remain in the local database/storage. The browser's synthetic cart item was removed and its seller test session signed out. No real buyer data was deleted.

## Browser evidence

- Buy choice exposes Continue as guest, Sign up and Sign in. Guest entry reaches the real catalogue.
- New seller signup reached the dashboard. Product creation and price/stock editing worked through the UI.
- Interrupted signup was reproduced: before the fix, typing one character removed the WhatsApp input. After the fix, the input remained and setup reached the dashboard.
- A guest added a synthetic product, viewed the cart and reached checkout's address form without signing up. No order/payment was submitted.
- Rejected cart additions previously left loading stuck; the rebuilt UI displays an unavailable-shop message and restores the button.
- Checkout fields now have associated accessible labels; framework promotion was removed from checkout.
- Homepage, seller signup, catalogue and buyer registration were checked at 375, 768, 1024 and 1440 pixels. Document content width never exceeded viewport width. Buy/Sell card heights matched at every width (402px on the small phone; 418px in the larger layouts).
- Product and checkout layouts were checked at the same four widths without horizontal overflow. Seller product workspace also passed the four-width check.
- Keyboard Tab reached a visible solid focus outline. Reduced-motion emulation reduced transition duration to 0.00001 seconds. This is sampled manual verification, not a complete assistive-technology or WCAG certification.

## Review fixes

One fresh read-only reviewer found five Important issues, all addressed:

1. WhatsApp bypass: failing regression cases for whitespace, punctuation-only input, letters and short numbers now pass; onboarding/settings enforce 10–15 normalized digits.
2. Resumed signup: browser reproduction and successful recovery documented above.
3. Edited photo gallery: live assertion failed before updating images together with the thumbnail, then passed.
4. Stale product details: product/action reads now use `no-store` rather than indefinite product caching. Strict build and public product checks pass; no separate automated frontend cache regression suite was introduced.
5. Catalogue truncation: 101-shop and 201-product fixtures failed then passed; service pages are traversed and direct product lookup resolves the requested handle and owner before visibility checks.

## Rulings made

In execution order, including decisions superseded later:

1. No component runner was installed: browser checks and route compilation verified primitives. Cost: frontend contracts have less automated regression protection.
2. Initially reused a bounded Headless UI menu. Cost: keyboard/focus checks were still needed; this was later superseded.
3. Initially exposed shops before product ownership existed. Cost: product search was temporarily empty; product discovery is now implemented.
4. Replaced the menu with direct links to prevent overlap. Cost: mobile account access is in the footer rather than a menu.
5. Blank search means browse. Cost: empty-search analytics would not distinguish browsing without additional instrumentation.
6. Buy/Sell is the first homepage decision, following the user's newer direction. Cost: product discovery takes an extra tap.
7. Used browser flow verification rather than adding a component runner during the redesign. Cost: less automated frontend regression coverage.
8. Real gateway onboarding, charges and payouts were not treated as verified. Cost: financial launch remains blocked until they are configured and tested.
9. Parent browser/build checks cover what the source reviewer did not independently test. Cost: this is not independent visual/accessibility certification.
10. Real-payment event delivery and concurrent signup/approval were not load-tested. Cost: concurrent setup may require retry handling, and production order delivery still needs durability testing.
11. Kept the implementation on the user's existing checkout and branch, as explicitly requested; no merge/push menu was needed for a separate feature branch because none was created. Cost: the changes are local commits, not a deployed or remotely reviewed release.

## Deferred minor

The seller Orders list shows order number, buyer email, general status and total. Separate payment and fulfilment state columns remain to be added.

## Required before a public launch

- Configure and verify the actual payment gateway, seller payout destination and fee handling in test mode before accepting real money. Current fee/payment-mode fields are not proof of working split settlement or automatic deductions.
- Configure production event/locking infrastructure, durable photo storage, email delivery and operational backups. Local runtime currently warns about in-memory services.
- Finish and review real privacy/terms pages linked from buyer registration; those policy routes are not included in this redesign.
- Exercise administrator approval through an authenticated admin session and complete real payment/order/fulfilment end-to-end testing.
- Expand concurrency, large-catalogue performance, accessibility and browser coverage before describing the application as production-ready.
