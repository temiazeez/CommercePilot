---
date: 2026-10-19
project: COMMERCEPILOT
status: local-prototype
tags:
  - commercepilot
  - progress
---

# COMMERCEPILOT — progress and next actions

Updated 19 October 2026. This is a working local prototype, not a public launch or a completed payment platform.

## Done and still needed

| Area | Done / what we have | Still needed | Priority |
| --- | --- | --- | --- |
| Foundation | Version-controlled Next.js storefront, Medusa backend and dedicated PostgreSQL setup; previous checks recorded separately from today's status check | Production configuration, durable infrastructure and deployment | Before launch |
| Homepage and navigation | Buy / Sell first; uppercase COMMERCEPILOT; Discover / Create without numbers; direct Buy, Sell, Account, Cart navigation; repeated footer menu removed | Refine the large intro, illustrations, type and spacing after selecting useful references | Design refinement |
| Buyer access | Guest browsing and checkout entry; account sign-up/sign-in | Complete and test the payment-to-order/receipt journey | Core next work |
| Seller access and setup | Separate seller sign-up/sign-in, required WhatsApp, email/password, shop naming, generated shop links and interrupted-setup recovery | Real-world usability review, account recovery and onboarding edge cases | Before pilot |
| Public shops and discovery | Approved shops, seller links, product/shop search and direct product pages | Categories and optional location filters; make direct shop browsing effortless | After core flow |
| Products and stock | Seller product creation/editing, NGN prices, stock and local photo uploads | Durable production images, concurrency/last-item tests and fuller catalogue checks | Before launch |
| Orders and cart | Seller-scoped order list and one-seller-per-cart rule; guest cart-to-checkout tested previously | Separate payment/fulfilment status, reliable paid-order creation, stock reservation and delivery/completion checks | Core next work |
| CRM | Customers page and persistent seller-scoped manual notes; enquiry model has status fields | Customer profiles, real order history, editable enquiry status, tags and follow-up tasks; not a complete CRM yet | Next feature |
| Dashboard and analytics | Seller workspace and basic product/order counts and order value | Verified paid revenue, traffic/enquiry events, conversion, date filters and clear metric definitions | After reliable source events |
| WhatsApp | Required seller number and click-to-chat links | Tracked enquiries; official Business Platform integration for automation or synced inbox if selected | Scope and configure |
| In-app messages | No working buyer/seller inbox | Private conversations, unread state, notifications, abuse reporting and permission tests | Not built; scope first |
| Payments and automatic fees | Checkout interface and payment/fee settings fields | Paystack test integration, server verification, duplicate-event safety, agreed fee model, seller payouts, receipts and refunds | Highest functional priority |
| Services | Requirements and UI prompts cover local-service enquiries | Service listings, area, availability, request/confirmation flow and cancellation rules | Planned; not built |
| Logo | Three generated concepts A/B/C plus comparison picture and header studies; downloadable files saved | User chooses later; then refine editable SVGs, wordmark, favicon and social-share assets | Awaiting choice |
| Design references and motion | Reference shortlist reviewed; useful panel/action feedback identified; basic transitions/reduced-motion CSS already exist | Apply selected improvements directly; finish action/pending/confirmed states and accessibility checks | Can proceed independently of logo choice |
| Google Stitch | Design brief, current screenshot and eight prompts prepared | User reports the generated result was worse; do not adopt it. Generated result has not been inspected here | Not adopted; existing site stays baseline |
| Testing and public launch | Earlier production build, unit tests and sampled responsive checks recorded | Complete payment/order tests, automated frontend coverage, authenticated admin review, real-phone/user checks, policies, backups and monitoring | Launch requirements |

Full payment remains the initial intended model. A single cart belongs to one seller. External payment after a WhatsApp conversation does not pass through our automatic-fee mechanism. Order value is not confirmed earnings. A service request is not a confirmed booking.

## Work completed today

| Work | Outcome |
| --- | --- |
| Wording and navigation cleanup | Implemented consistent uppercase branding, Discover/Create labels, direct header links and removal of repeated footer navigation |
| CRM repository assessment | Reviewed kargulstudio/sales-crm; recommended adapting selected licensed UI patterns, not treating its demo data store as a working CRM backend |
| Reference research | Reviewed 60fps, Bento Grids, Unsection, Footer Design, Jiro and the supplied getdesign.md catalogue; recorded what fits and what to avoid |
| Brand concepts | Generated three monochrome transparent PNG concepts and a light/dark comparison with small-size samples and header studies; no logo selected |
| Stitch materials | Prepared original DESIGN.md, eight step-by-step prompts and a current homepage screenshot; no upload or generation was performed by this assistant |
| User decision | User will choose the logo later and continue gathering references; Stitch output was disliked and has not been applied |
| Handoff | Created this done/next table and saved the 19 October update to the existing Obsidian workspace |

The work stayed in the original checkout on the current branch, with no separate worktree, push, deployment, real payment or third-party template installation.

## Verification and limits

- Fresh status check at approximately 08:00 America/New_York on 19 October: storefront port 8001 and backend port 9000 are listening; backend /health returned HTTP 200.
- These checks establish local service availability only. They do not prove a completed checkout or payment.
- Earlier verification recorded a successful production storefront build, backend TypeScript checks and 7 unit-test suites / 23 tests. Those suites were not rerun for this note.
- Earlier sampled responsive checks covered 375, 768, 1024 and 1440 px. These are not a complete accessibility certification or real-device pilot.
- Admin review UI was not exercised in an authenticated admin session. Real payment/order/fulfilment completion remains unverified.
- No production deployment, finished logo, full WhatsApp integration or working service-booking engine is claimed.
- The rejected Stitch output was reported by the user, not independently reviewed.
- Obsidian files were updated locally. Cloud/phone sync was not verified.

## What can proceed while references are being collected

| Order | Next action | What it depends on |
| --- | --- | --- |
| 1 | Finish the customer/enquiry data and order-history slice, with seller-isolation tests | Existing backend; no final logo needed |
| 2 | Define the fee model and implement Paystack test payments, verified events and seller settlement handling | Fee decision plus provider test credentials/account setup; never paste secrets into chat |
| 3 | Add distinct payment/fulfilment states, test stock safety and complete a full test purchase | Reliable payment events and order workflows |
| 4 | Apply a selected visual improvement one section at a time, preserving the current site baseline | A specific reference or chosen treatment; no wholesale Stitch replacement |
| 5 | Add the smallest useful communication flow, then services | Clear scope for WhatsApp vs in-app messaging and enquiry vs booking |
| 6 | Run a small independent seller/buyer pilot and production-readiness review | Stable core flow, policies, durable storage and monitoring |

Design reference gathering does not require restarting the application or postponing backend correctness work. None of the pending features above was implemented during this documentation update.

## Saved artefacts and evidence

Repository documents:
- docs/verification/2026-10-19-professional-redesign.md — earlier implementation/test evidence and limitations
- docs/product/2026-10-19-changes-and-crm-review.md — detailed change register and CRM assessment
- docs/product/2026-10-19-premium-reference-shortlist.md — references, motion shortlist and proposed review window
- docs/brand/2026-10-19-logo-concepts/README.md — logo concepts and checks
- docs/brand/2026-10-19-logo-concepts/comparison-desktop.png — downloadable comparison picture
- docs/design/stitch/prompts.md and DESIGN.md — reusable Stitch materials, not adopted application changes

Today's saved checkpoints before this documentation update:
- 3e426fb — wording/navigation cleanup and CRM assessment
- b36b160 — curated brand and motion references
- c46635c — logo concepts and header studies
- 9705eaf — Stitch design prompt pack

The proposed month-long review target is around 19 November 2026, not a guaranteed public launch or scheduled background job.
