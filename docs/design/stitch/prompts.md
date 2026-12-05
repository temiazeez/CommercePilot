# COMMERCEPILOT — Google Stitch prompt pack

Prepared 19 October 2026. Original prompts for this project, not a copied or purchased getdesign.md analysis. No prompts or local files have been uploaded to Stitch by this task. Application code is unchanged.

## How to use

1. Start a COMMERCEPILOT web-design project in [Google Stitch](https://stitch.withgoogle.com/).
2. Supply the nearby [DESIGN.md](DESIGN.md) and [current homepage screenshot](current-homepage.png) as context. If file attachment is not available in your session, paste the design brief as text. Stitch cannot reach your computer's localhost URL from the internet. Share public interface screenshots only, not customer records, API keys, payment details or passwords.
3. Paste Prompt 1 first. Choose/refine the homepage before using the remaining prompts. Keep everything in the same project and refer back to the selected screen so typography/components remain consistent.
4. Use one subsequent screen/flow prompt at a time. If a prompt produces too many screens, ask for only its first screen, then continue.
5. Use Prompt 8 for a focused polish pass. Return screenshots, shared design rules and any exported frontend files to the CommercePilot workspace for review. Mockups and frontend code do not establish working payments, authentication or seller isolation.

## Prompt 1 — establish the direction and homepage

Redesign the attached COMMERCEPILOT homepage as a premium, approachable commerce platform. Improve the existing design rather than replacing the product concept. Use the attached DESIGN.md as the visual and product brief, not as evidence that all described features are implemented.

COMMERCEPILOT connects buyers with independent sellers of products and, later, local services. We are not the merchant. Design for everyday Nigerian WhatsApp sellers and buyers, including students but not only students. It must feel fresh and confident while remaining easy for someone using an online shop for the first time.

Create the homepage first, in desktop 1440 px and mobile 390 px versions. Retain the uppercase COMMERCEPILOT text wordmark; the logo has not been chosen. Keep one clear header: Buy, Sell, Account, Cart. On mobile, use two compact rows if needed; never overlap labels or hide account access.

Keep “Buy or sell / Your way” as the headline, with a shorter intro and stronger hierarchy. Present two equally important cards: Discover / Buy and Create / Sell, with concise descriptions and clear actions. Use intentional original illustration or shapes rather than generic stock shopping-bag/store clip art. Give the cards equal visual weight and align their actions. Bring both choices into view early on mobile without making text or controls tiny.

Use warm off-white #FAFAF9, near-black #1C1917, white surfaces and restrained amber #A16207. Refine the typography, spacing, image/illustration quality and alignment. Premium should feel warm and modern, not corporate, flashy or empty. Use readable Inter-like sans-serif type, subtle borders and disciplined corner radii. A little character is welcome; forced slang is not.

Do not show clothes/products on this platform entry page, add Nigeria beside the name, display Shipping to Nigeria, number the cards 01/02, add decorative full stops, repeat navigation in the footer or invent testimonials. Avoid huge heroes, excessive scrolling, glass effects, neon gradients and decorative animation. Provide visible focus, strong text contrast and 44 px touch targets. Suggest only restrained action feedback with a reduced-motion alternative.

Deliver the two named screens plus reusable colour/type/spacing/button/card rules. Focus on this homepage first, not the whole application.

## Prompt 2 — marketplace browse, then seller shop

Continue the selected COMMERCEPILOT style and shared components. Design the buyer browse screen first in desktop and mobile versions. Keep the header and typography consistent with the selected homepage. Buyers can browse without registering.

Make search prominent, with a short category row and a simple filter control. Use a clean two-column mobile product grid, readable naira prices, balanced image ratios and seller attribution. Sample content should span clothes, perfume, accessories and everyday goods rather than one fashion brand. Include a clear Products / Services switch as a future design extension, without implying services are already live. Do not add a campus restriction or request precise location before browsing.

Show a useful empty-search state and a loading state that preserves layout. Use fictional prototype products, not invented reviews or seller verification.

After this screen is approved, design a direct seller shop page using the same system: seller-chosen name, concise description, search within that shop and that seller's catalogue. COMMERCEPILOT is the platform, not the seller's shop name. Keep ordering and product attribution clear.

## Prompt 3 — seller account and shop setup

Continue the selected visual system. Design the seller registration flow, one step at a time, for a first-time WhatsApp seller.

Step 1 is Sign up: required WhatsApp number, email and password, visible labels, concise help and a clear Sign in alternative. Show phone/password validation errors without clearing input. Sign in is a separate simple form and must not include shop creation fields.

Step 2 is Create your shop: the seller supplies the shop name. Generate a readable shareable shop link automatically, handle duplicate names with a simple suffix and show the resulting link for review/copy. Do not ask the seller to invent a URL. Avoid invented public domains; label any illustrated host as a placeholder.

Show progress, Back, Continue and pending/error states. Keep setup short and reassuring. Do not use a payment badge or falsely promise instant seller approval. After creation, show the next useful actions: Add your first product and Share your shop. Distinguish account creation, shop creation and any shop review status. Desktop and mobile layouts must match the same component system.

## Prompt 4 — seller workspace

Continue the selected COMMERCEPILOT design system. Design the seller Today screen, desktop and mobile. It should feel like a calm, well-designed shop workspace, not a corporate CRM or complex analytics terminal.

Navigation: Today, Products, Orders, Customers, Settings. Emphasise Add product and Share shop. Use a small aligned summary row, orders needing action, low-stock information and clear next steps. Include a new-shop empty state with zero activity, not fake revenue or a prefilled success chart. If illustrating an established shop, visibly label records as sample data and distinguish order value from confirmed paid revenue.

Use the selected warm palette and type scale, clear status labels, restrained icons and readable tables. On mobile, turn dense rows into useful cards and preserve access to key destinations. Keep the shop link easy to find and copy. Show a save/copy confirmation state, with accessible status text, not just a colour flash.

Do not add ten metric cards, a giant chart, unrelated sales pipelines, a pretend connected WhatsApp inbox or fake payout balances. Deliver the Today screen and its empty state before expanding to other sections.

## Prompt 5 — customers, enquiries and follow-ups

Continue the chosen seller workspace. Design the Customers screen first, followed by a customer detail panel using the same visual system.

Keep search/filter controls straightforward. Use fictional prototype records and fields relevant to a small seller: customer name, last order date, order count, enquiry status and next follow-up. The detail panel should show order history, private notes and a small follow-up task area. Avoid enterprise deal pipelines and synthetic sales scores.

Use an understandable empty state and a failed-save state. Customer panels must be readable on mobile, keyboard accessible, closable and return focus correctly. Label the WhatsApp action “Open WhatsApp”; a chat link does not imply message syncing or automation. If showing future in-app DMs, mark that screen as a planned prototype rather than a live integrated inbox. Never expose one seller's customers to another seller.

## Prompt 6 — cart and full-payment checkout

Use the approved COMMERCEPILOT buyer components to design a simple one-seller cart and checkout. Browsing and checkout entry do not require an account; Sign in remains optional.

Show product, variant, quantity, delivery information and an unambiguous naira total. Keep all items attributed to one seller and show a clear choice when an item from a different seller would replace the cart. Do not silently mix sellers or lose an existing cart.

Full payment is the initial model. Make any actual buyer-facing fees visible, but do not invent a fee percentage or settlement policy. Do not claim a provider is connected. Design separate processing, confirmed-paid, failed and cancelled states. Success appears only after verified payment, not immediately after a button click. Include a recovery action that preserves entered information. No decorative motion, false trust badges or invented delivery guarantees.

## Prompt 7 — future local services extension

Extend the selected marketplace style with a service detail page for an independent provider such as a hair stylist or cleaner. This is a future service-enquiry prototype, not a claim of a working booking engine.

Show service name, provider, real-world service area, duration where appropriate, starting price or quote basis, and what the service includes. Primary action: Request availability. Do not use stock, shipping or Add to cart for a time-based service. Ask only the minimum request details. Never expose a buyer's home address publicly.

Design requested, provider-confirmed and unavailable states with plain text labels. A submitted request is not a confirmed appointment. Keep provider communication and cancellation expectations clear. Preserve the platform identity and navigation; do not make the whole website look like a salon or cleaning company.

## Prompt 8 — focused premium refinement

Refine the selected screen without changing its product flow, chosen palette, brand name or shared components. Improve one thing at a time: typography, then spacing/alignment, then imagery and feedback states.

Remove filler labels and unnecessary sections. Keep Buy and Sell immediately understandable. Align comparable cards, actions, prices and status labels; long names must wrap safely. Check 375 px and 1440 px layouts and 200% zoom. Keep text readable, touch controls at least 44 px and keyboard focus visible. Resolve actual layout collisions rather than shrinking everything.

Use only purposeful 150–250 ms feedback and provide a reduced-motion alternative. Do not add autoplay video, scroll hijacking or decorative loaders. Include missing empty/error/pending states. Explain the specific improvements and what still needs implementation. Return the updated screen and consistent design rules, not a new unrelated style.

## Reference notes and review scope

- The supplied [getdesign.md catalogue](https://getdesign.md/design-md) contains many independent design analyses; the URL does not identify the user's selected design. The [Passionfroot-inspired public preview](https://getdesign.md/design-md/passionfroot) was inspected as one possible warm, creator-marketplace reference, not copied or selected on the user's behalf. No paid analysis was accessed.
- Google's [Stitch introduction](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/) describes UI generation from design context and interactive iteration. Its [DESIGN.md announcement](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/) describes import/export of design rules. Exact controls may vary; use the options available in the user's session.
- Current homepage inspected at localhost on 19 October. Its large heading and illustration cards establish the warm direction but delay the choices vertically. The redesign brief targets that hierarchy and generic illustration, not a wholesale platform rebuild.
- The UI/UX skill informed mobile controls, typography, meaningful states and consistent navigation. Its generic full-site suggestion (testimonial-led landing page and unrelated palette) was not a fit and was not adopted.
- No Stitch generation, upload, application source change, dependency install, logo selection or backend integration was performed by this prompt-writing task.
