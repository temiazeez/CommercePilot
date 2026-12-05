# COMMERCEPILOT — design brief for Stitch

Status: proposed design exploration, 19 October 2026. This file guides new mockups only. It does not replace approved application styles, select a logo or declare planned functionality implemented.

## Product and people

COMMERCEPILOT connects buyers with independent sellers. It is not the merchant. A seller gets a shareable shop and a private workspace for products, orders and customers. Buyers can search across shops or follow a direct shop link. The product should eventually support local services too; service enquiry designs must not imply a confirmed booking backend already exists.

Design for first-time users and everyday WhatsApp sellers in Nigeria, including but not limited to students. Use naira prices and realistic multi-category content. Do not put “Nigeria” beside the brand or show “Shipping to Nigeria” in the platform header.

## Visual direction

Warm, modern, approachable premium. Editorial care with practical commerce usability. Confident typography, deliberate whitespace, clean image crops, crisp alignment and restrained original illustrations. Youthful without forced slang. Avoid the generic enterprise SaaS dashboard aesthetic on buyer pages.

Retain these working tokens unless a later, deliberate revision is approved:

| Role | Value | Intent |
| --- | --- | --- |
| Canvas | #FAFAF9 | Warm almost-white background |
| Surface | #FFFFFF | Cards and form surfaces |
| Primary text | #1C1917 | Readable near-black text and main buttons |
| Secondary text | #57534E | Supporting information, not pale grey essential text |
| Accent | #A16207 | Restrained amber for focus, highlights and supporting emphasis |
| Soft accent | #FEF3C7 | Quiet accent panels, not a whole-screen gradient |
| Border | #D6D3D1 | Dividers and input boundaries |

Use Inter or a comparable readable sans-serif. Prefer one family with a controlled weight hierarchy. Body text 16 px; small helper text 12–14 px, not essential information in tiny text. Avoid ultra-tight tracking and large headings that push the primary action below the fold. Headline range about 32–40 px on mobile and 48–64 px on desktop. These are design targets, not rigid values that override content fit.

Use a consistent 4/8 px spacing rhythm, 12–20 px corner radii, subtle borders and minimal shadows. Create personality through composition and illustration, not noise, huge gradients, chrome effects, glass panels or animated background decoration.

## Brand and language

- Always COMMERCEPILOT, uppercase, with no decorative full stop. Use a text wordmark until a logo is selected. Do not choose among the existing unapproved logo concepts or invent a new one.
- Primary roles are Buy and Sell. Supporting labels are Discover and Create, without 01/02 or slashes.
- Keep “Buy or sell / Your way” as the initial homepage headline. Supporting copy may be shortened, not made cryptic.
- Use plain labels: Shop, Products, Orders, Customers, Enquiries, Settings, Sign in, Sign up. No “buyer space”, “seller energy” or invented jargon.
- No decorative punctuation on short headings/buttons; ordinary explanatory sentences can use punctuation.
- No fake reviews, earnings, verification badges, popularity claims or urgency timers.

## Navigation and page families

### Public entry

The homepage helps a visitor choose Buy or Sell before showing merchandise. Use one calm header with Buy, Sell, Account and Cart. A compact two-row mobile header is acceptable if the full wordmark and controls will not fit safely in one row. No full-screen overlapping menu or duplicated Explore/Sell/Account footer columns.

The Buy and Sell choices have equal prominence, comparable descriptions and visible actions. Aim to show both choices early on a 390 × 844 mobile screen without shrinking text or touch targets; some scrolling is acceptable. Do not create a long marketing landing page.

### Buyer

Browsing and product checkout entry do not require an account. Sign-in and sign-up remain available. Search is visible; category/filter controls are simple. Show seller attribution on marketplace cards, not just a product photograph and price. Direct shop pages belong to the seller and show that shop's own name and search.

A cart contains one seller's products. Checkout uses full payment initially, with a clear total and delivery details. Do not invent a fee percentage, seller settlement policy or working payment connection. Pending, paid, failed and cancelled are different states; confirmation follows verified payment, not a timer.

### Seller

Separate Sign up from Sign in. First sign up with required WhatsApp number, email and password; then name the shop. Generate a readable shareable shop link from the shop name, resolve conflicts automatically, show it for review/copy and allow the seller to change the shop name. Do not force a seller to invent a URL or show shop creation fields on the sign-in form.

Workspace navigation: Today, Products, Orders, Customers, Settings. Enquiries can be an understandable section within Customers. Prioritise Add product, Share shop and orders needing action. A new shop has honest empty states, not a full chart of invented sales. Distinguish order value from verified paid revenue.

CRM shows customer search, order history, notes, enquiry status and a next follow-up. Respect seller privacy in the design. WhatsApp click-to-chat is not an integrated inbox; distinguish “Open WhatsApp” from planned message automation and in-app chat.

### Services — future extension

Use a service card/detail variant with provider, service type, starting price or quote, location/service area and a clear Request availability action. Do not use shipping, stock or Add to cart for time-based services. Never show a request as a confirmed appointment until the provider confirms. Avoid exposing a buyer's home address publicly.

## States, responsiveness and motion

Design desktop at 1440 px and mobile at 390 px, with checks at 375 px. No overlapping text, navigation or price labels; long shop/product names wrap safely. Keep readable content at 200% zoom. Touch controls target at least 44 × 44 px. Provide keyboard focus, visible form labels and errors beside the related input. Do not communicate status through colour alone.

Include relevant empty, loading, validation-error and success states. Use 150–220 ms press/fade feedback and about 200–260 ms panel transitions where useful. These are suggested timings, not a demand to animate every component. Provide reduced-motion alternatives, predictable focus and non-hover access to all actions. Do not hide important content behind scroll reveals, autoplay video or loading choreography.

## Handoff and reality boundary

Ask for named screens, reusable components, a shared design system and annotations for states/interaction. Keep prototypes separate from production integrations. Frontend output must later be adapted to our existing Next.js 15 / React 19 / Tailwind 3 application and Medusa backend; do not replace authentication, database, seller permissions or payment logic with demo client-side code.
