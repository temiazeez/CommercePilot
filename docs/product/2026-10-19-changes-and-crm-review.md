# COMMERCEPILOT — changes and CRM review

## Scope

This update implements the requested wording/brand/navigation changes only. Messaging, financial integration and a replacement CRM are not silently included or installed. The existing Medusa backend, PostgreSQL database and seller ownership boundaries remain in place.

The later reference review adds proposed brand, layout and motion work below. See the [premium reference shortlist](2026-10-19-premium-reference-shortlist.md) for the five supplied destinations, specific examples, limitations, logo brief and four-week working target. These research additions are not implemented animation or logo changes.

## Change register

Latest handoff: [done/next table and 19 October progress](2026-10-19-progress-and-next-actions.md). The same update is saved in the existing Obsidian workspace. The logo choice is deferred; the user is continuing reference research.

| Area | What exists now | Change or work needed | Status / order |
| --- | --- | --- | --- |
| Brand | Shared site name across navigation, checkout, account copy and metadata | COMMERCEPILOT in all caps; no decorative brand full stop | Implemented in this update |
| Entry labels | Buy / Sell cards | Discover and Create without numbers or slashes | Implemented in this update |
| Wording | Marketplace and account entry screens | Short, direct headings; remove “Find your kind of good”; avoid forced slang and decorative heading punctuation | Implemented in this update |
| Navigation | Repeated header/footer destinations | One header order: Buy, Sell, Account, Cart; remove the repeated footer navigation; retain account access on mobile | Implemented in this update |
| Mobile layout | Responsive cards and forms | Preserve equal card heights, non-overlapping navigation and readable text | Verified at 375, 768, 1024 and 1440 pixels |
| Seller workspace | Today, Products, Orders, Customers and Settings | Keep working product, inventory and seller-scoping features | Existing local functionality |
| CRM | Manual customer notes | Customer list, customer detail panel, actual order history, enquiry status, tags and follow-up tasks | Recommended next feature |
| In-app DMs | No buyer/seller inbox | Authenticated conversations, private seller/customer threads, unread counts, reporting and notifications | Not built; define the messaging scope first |
| WhatsApp | Seller phone number and click-to-chat links | Track enquiries; separately connect the official Business Platform if automated notifications or inbox syncing are required | Link works; connection/automation not built |
| Payments and fees | Cart and checkout screens; payment-mode/fee fields | Gateway integration, payment verification, seller bank onboarding, settlement split, receipts, refunds and duplicate-event handling | Required before real payments |
| Analytics | Product count, order count and order value | Paid revenue, visits, enquiries, conversion, popular products and date ranges based on real events | After payment/enquiry data is reliable |
| Services | Product-only selling flow | Service listings, service area, availability, booking requests, confirmations and cancellation/completion rules | Separate feature; student-friendly but not student-only |
| Discovery | Product/shop text search | Categories and optional location/campus filters | Planned |
| Trust and launch | Shop approval and seller isolation | Real identity checks where appropriate, reporting, policies, durable storage, backups and operational testing | Before public launch |
| Logo and identity | Uppercase text wordmark; [three logo concepts and header studies](../brand/2026-10-19-logo-concepts/README.md) now prepared | Select a direction, refine editable SVGs and wordmark, then test mobile lockup, favicon and social-share assets | Concepts ready; recommendation A; selection and production rollout pending |
| Premium consistency | Inter, shared colours, surfaces and basic hover feedback | Refine shared type/spacing rules, image ratios, long names and font delivery; no fashion-only branding | Proposed design refinement |
| Stitch design exploration | [Original prompt pack, proposed design brief and current screenshot](../design/stitch/prompts.md) prepared; user reports its generated design was worse | Do not adopt the rejected output; refine the existing site directly from selected references | Not adopted; generated result not independently inspected |
| Purposeful motion | Basic transitions and a reduced-motion CSS rule | Button/pending/confirmed feedback and customer panels first; search/setup transitions second | Shortlisted; not implemented in reference review |
| Dashboard composition | Existing seller navigation and counts | Restrained summary cards plus clear next actions; reuse selected licensed CRM UI patterns, not a full demo dashboard | Proposed; depends on reliable data |
| Compact footer | Repeated navigation removed | Branded support/legal links only when working destinations exist; no giant wordmark or repeated header menu | Proposed; preserve simple navigation |
| Validation and pilot | Previous responsive checks recorded below | Keyboard/zoom/reduced-motion checks, real Android testing, five-user task pilot and regression checks | Required before calling the new polish finished |

Full payment remains the current intended model. A cart remains limited to one seller. Fee deduction must be implemented and tested through platform payments; an external cash/transfer payment after a WhatsApp chat does not pass through our fee mechanism. Order value must not be described as confirmed earnings.

## Assessment of the supplied CRM

Repository: [kargulstudio/sales-crm](https://github.com/kargulstudio/sales-crm). Assessed read-only on 19 October 2026; no dependency, script or agent instruction from it was installed or run.

| Question | Finding | Consequence for COMMERCEPILOT |
| --- | --- | --- |
| Can its source be reused? | The repository has an [MIT licence](https://github.com/kargulstudio/sales-crm/blob/main/LICENSE) | Preserve its copyright/licence notice for reused code; inspect assets separately |
| Is it a ready CRM backend? | Its [company store](https://github.com/kargulstudio/sales-crm/blob/main/stores/companies-store.ts) starts from sample data and uses in-memory Zustand updates | Do not use it as production customer storage or claim the demo has working seller isolation |
| Are its statistics real analytics? | Its [company helpers](https://github.com/kargulstudio/sales-crm/blob/main/lib/companies.ts) calculate demo activity from other sample values and use a fixed date | Replace with actual events, order/payment records and dates; never display synthetic performance |
| Is it a drop-in match? | Its [package manifest](https://github.com/kargulstudio/sales-crm/blob/main/package.json) uses Next 16, React 19 and Tailwind 4; our storefront uses Next 15, React 19 and Tailwind 3 | Adapt selected interface components; do not replace our application or upgrade the whole stack merely to import a dashboard |
| What is useful? | Search/filter/table interactions, sidebar composition and detail panels | Translate enterprise sales-company language into Customers, Orders, Enquiries and Follow-ups |

Recommendation: reuse suitable, licensed interface pieces, while building the customer/enquiry/task data and permissions on our existing backend. This is a hybrid approach—not rebuilding every visual component, and not importing a demo as a complete CRM. No third-party company names, logos, fake revenue or simulated notifications should become live COMMERCEPILOT records.

## Copy direction

Short, friendly and action-led, rather than corporate or cryptic. The [Bumpa site](https://www.getbumpa.com/) and [Selar's platform introduction](https://selar.com/blog/introducing-selartotheworld-cf726e91c32a/) were checked for plain commerce language. The resulting COMMERCEPILOT copy is original. The UI/UX skill informed consistent labels, visible mobile account access and wrap-safe navigation.

Headline: “Buy or sell / Your way”. Buyer entry: “Start shopping”. Card labels: “Discover” and “Create”. Full stops remain where they serve ordinary explanatory sentences.

## Verification of this wording update

- Production storefront build passed with TypeScript checking enabled. No backend/data migration/dependency changes were made.
- Live homepage and buyer-entry controls show the new copy. Header links retain the same order on mobile and desktop. Footer navigation links are absent.
- At 375, 768, 1024 and 1440 pixels, document width does not exceed viewport width. The Buy/Sell cards retain equal heights. Cart wording remains on one line.
- `rg` found no remaining mixed-case `CommercePilot`, numbered `01 /` / `02 /` card labels or “Find your kind” strings under storefront source.
- Existing backend tests were not rerun for these presentation-only changes; their previous results are recorded separately.
- Preview: [desktop](../verification/screenshots/commercepilot-wording-desktop.png), [mobile](../verification/screenshots/commercepilot-wording-mobile.png).
