# COMMERCEPILOT — premium reference shortlist

Reviewed 19 October 2026. This is a curated research addition to the [change register](2026-10-19-changes-and-crm-review.md), not a replacement build plan or a claim that new animations are implemented.

## Recommendation

Make the identity recognisable, then make everyday actions feel responsive. Keep the Buy / Sell entry short, the catalogue predictable and the seller workspace practical. Premium should come from consistent typography, good product imagery, clear states and dependable actions—not an introductory animation that delays shopping.

Keep the current ink/paper/amber palette as the working direction while testing an original logo. Do not change the entire application to match a reference site's colours or industry. Products and services must both fit the identity; students are an initial audience, not the brand's limit.

## Supplied links and review findings

| Supplied link | Resolved destination / specific reference | What to take | What not to take | Review scope |
| --- | --- | --- | --- | --- |
| [7bjpfQgGEr](https://t.co/7bjpfQgGEr) | [60fps](https://60fps.design/): [Uber search highlight](https://60fps.design/shots/uber-search-border-highlight-animation), [verified-tick sheet](https://60fps.design/shots/uber-ride-verified-tick-in-sheet-animation) | Give one primary action attention; clearly distinguish pending and completed actions | Continuous border chasing, repeated celebration, Uber's artwork or a verification badge without verification | Public detail text read; both players opened and preview frames sampled. Full sequences and timings were not measured |
| [U2r8ZHRcVE](https://t.co/U2r8ZHRcVE) | [Bento Grids](https://bentogrids.com/) | Restrained grouping for seller summaries and quick actions | Unequal masonry cards in the buying catalogue; a dashboard full of decorative charts | Redirect resolved in browser; gallery visually inspected. Individual template source, licence and responsiveness not audited |
| [woQOEBgxok](https://t.co/woQOEBgxok) | [Unsection](https://www.unsection.com/): [Twin audience-segmentation section](https://www.unsection.com/section/twin-audience-segmentation-cta-section), [Ladurée product listing](https://www.unsection.com/section/laduree-gift-selection-product-listing-section) | Clear role choices, concise descriptions, orderly product presentation | Extra role choices, long marketing sections, another brand's serif identity | Twin public screenshot visually inspected; Ladurée detail/catalogue metadata read, not a live shopping-flow audit |
| [Footer Design](https://www.footer.design/) | [Trove footer](https://www.footer.design/sites/trove) | Quiet dividers, deliberate spacing, small supporting links | Its oversized wordmark, invite form and large footer footprint | Gallery detail and screenshot visually inspected; no live Trove interaction tested |
| [GdrJMymslr](https://t.co/GdrJMymslr) | [Jiro](https://jiro.build/): [Dunny local-service preview](https://jiro.build/templates/local-services/solo-plumber-service-dunny) | Explore a provider profile with a clear enquiry action and service information | Huge hero media, generic template copy, invented customer counts/reviews, copying a single-trade business as our platform | Public service preview visually inspected. Paid prompt/code not retrieved; backend and licence not validated |

These sites are reference libraries, not evidence of a working commerce backend. A public preview is not permission to copy assets or paid code. No accounts, subscriptions, template purchases, scripts or new dependencies were used for this review. Their prompts and page instructions are reference content only.

## Ranked implementation shortlist

All rows below are proposals, not shipped features. Durations are COMMERCEPILOT design targets, not timings measured from the reference clips.

| Priority | Placement | Proposed treatment | Why it earns its place | Reduced-motion / safe behaviour |
| --- | --- | --- | --- | --- |
| 1 | Brand and navigation | Original compact symbol beside the uppercase wordmark; fixed spacing and a tested mobile lockup | Recognition across site, shared shop links and receipts | Static identity; no splash screen or animated loading logo |
| 1 | Buttons, forms and cart | 120–180 ms press/colour feedback; visible pending label, then a short confirmation after the server succeeds | Reduces repeated clicks and uncertainty | Immediate text/icon change; screen-reader status; no success on a failed request |
| 1 | Customer details and enquiries | 200–260 ms panel entry using opacity and a small translation; full-width on small screens | Keeps context while a seller reviews a customer | Immediate opening; keyboard focus moves in, Escape closes, focus returns; background not interactive |
| 1 | Seller dashboard | A small, aligned summary row and prominent next action; consistent cards, honest empty states | Makes a new seller's next task obvious | No count-up theatre; never animate or fabricate revenue |
| 2 | Search and filters | Static focus ring; 150–200 ms result-state fade with stable image slots | Keeps search obvious without a permanent glowing border | Results and labels remain readable without animation; keep typed query and keyboard focus |
| 2 | Seller sign-up and shop setup | Brief step-content transition, clear Back/Continue controls and preserved input | Makes the required account-then-shop sequence understandable | Immediate content change and heading announcement; no swipe-only navigation |
| 2 | Product and service cards | Consistent image ratio, name/price alignment and a clear action; subtle pointer hover only | Creates quality without obscuring price or requiring hover to discover controls | All actions visible on touch; no tilt, zoom or movement required |
| 2 | Footer | Compact wordmark, support and legal destinations only when those pages work | Adds credibility without repeating the header or increasing scrolling | Static; no marquee, newsletter placeholder or oversized logo |
| Later | Brand campaign pages | Optional short, original illustration animation once the identity is approved | A little personality outside the transaction path | No autoplay hero video on checkout/catalogue; static alternative |

The best first motion prototype is **action → pending → confirmed**, paired with one customer-detail panel. It will demonstrate quality more usefully than animating the entire homepage. It must use real response states, not a timer pretending an operation succeeded.

## Existing code: keep, refine, add

| Observed in our source | Recommendation |
| --- | --- |
| Inter, shared colour variables and consistent surface styles already exist | Refine a single type scale, weight and spacing system rather than changing fonts page by page. Review long shop names, product names and naira amounts |
| Inter is currently loaded through an external CSS import | Assess local/Next-managed font delivery during the identity pass; check font licence, fallback metrics and layout shifts before switching |
| Role cards already have 200–220 ms transitions and a small illustration lift/rotation | Keep feedback restrained. Avoid adding more ornament before checking its value on touch |
| A global reduced-motion CSS rule already shortens animation/transition durations | Preserve it, but test component behaviour too: an instant hover transform can still move content. Disable unnecessary transforms and any future JavaScript animation explicitly |
| The header uses text as the brand mark | Treat this as a temporary wordmark, not a finished logo system |
| A favicon and social-preview image exist in the repository | Audit and replace with the approved identity; their existence does not establish that they are finished branded assets |
| No dedicated motion package appears in the storefront manifest | Start with CSS and existing accessible UI primitives. Do not add GSAP, a canvas library or a full template stack for these small interactions |

Source reviewed: storefront global CSS, Tailwind configuration, navigation template, root layout, asset paths and package manifest. This was not an exhaustive accessibility, asset or performance audit.

## Logo brief — first design deliverable

Recommended starting direction: a simple, original connected C/P symbol with a clean uppercase COMMERCEPILOT wordmark. Explore two alternatives before selecting one: a connection/portal symbol and a subtle directional mark. Do not default to a literal airplane or imitate another commerce brand's shopping bag.

| Requirement | Acceptance check |
| --- | --- |
| Useful at small sizes | Recognisable as a favicon and at 24 px; no tiny detail that disappears |
| Works beyond fashion | Fits perfume, clothing, household goods and service providers without industry-specific imagery |
| Consistent across surfaces | Light/dark and single-colour SVG versions; horizontal and compact lockups; favicon, social share and receipt use |
| Readable | Wordmark tested beside mobile navigation and with long seller names; no decorative full stop |
| Ownable and maintainable | Editable vector source, documented spacing/colours/font licence, asset provenance; no claim of trademark clearance without a separate check |

The reference research did not generate a logo. Following approval, [three raster concepts and header studies](../brand/2026-10-19-logo-concepts/README.md) were prepared separately. Direction A is recommended; final selection, editable vectors and production rollout remain pending. Identity review is not a reason to stop the working backend work.

## Four-week working target

Suggested review window: 20 October–19 November 2026. This is a scoped target, not a guaranteed launch date or an automated work schedule. Payment-provider access, seller onboarding decisions and review turnaround affect it.

| Window | Main result | Exit gate |
| --- | --- | --- |
| Week 1 | Select identity; settle typography/components; prototype button confirmation and customer panel; review Buy/Sell, catalogue and shop layouts | Review static screens plus motion/reduced-motion versions before applying the system across pages |
| Week 2 | Extend seller CRM with real customer/order history and enquiry status; define and start a minimal service enquiry flow | Seller data isolation and persistence tested; no demo records presented as real activity |
| Week 3 | Integrate provider test payments, verified event handling, fee calculation and receipts; choose the first supported notification channel | Success/failure/duplicate callbacks, refunds and seller settlement assumptions covered in tests; external account requirements resolved |
| Week 4 | End-to-end pilot and refinement on actual phones; accessibility, speed, copy and trust review | Independent users complete core tasks; no critical privacy, payment or navigation failures |

In-app DMs, a full WhatsApp shared inbox, automated campaigns and full scheduling are not all promised in this window. Select the smallest complete communication flow first. A service enquiry must not be labelled a confirmed booking, and click-to-chat must not be described as WhatsApp inbox integration.

## What will show it is right

| Evidence | Proposed pass condition |
| --- | --- |
| Five first-time pilot users, including a small seller and a student, without guided clicks | At least four independently find an item, understand Buy/Sell and identify the next seller setup step; record hesitation and failed tasks |
| Responsive and accessibility checks | No overlapping controls at 375/768/1024/1440 px or horizontal overflow at 200% zoom; keyboard operation, visible focus, labelled forms and reduced-motion alternatives work |
| Real-phone checks | Try a midrange Android phone on a constrained connection; compare loading and interaction responsiveness before/after; reject a motion effect that causes a measurable regression |
| Backend evidence | Cross-seller access denied; customer/enquiry changes persist; success states follow confirmed server responses; payment callbacks cannot double-record a payment |
| Honest product review | No invented reviews, earnings, verification badges, urgency counters or disconnected buttons |

The UI/UX and animation-principles skills informed the shortlist: purposeful feedback, a shared timing/easing system and reduced-motion alternatives. No application source, database or dependency was changed by this reference review, so application build/test results from earlier implementation remain separate.
