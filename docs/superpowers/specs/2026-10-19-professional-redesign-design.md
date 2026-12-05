# CommercePilot professional redesign

## Intent

CommercePilot is a simple, trustworthy Nigerian marketplace for independent sellers and their buyers. It is a platform, not a retailer: people may browse a marketplace as guests, use a seller's direct shop link, or run their own shop.

The redesign makes the two audiences unmistakable from the first interaction:

- **Buyer**: browse and buy immediately, with a customer account optional.
- **Seller**: sign up or sign in separately, then create a shop in two short steps.

Success means an ordinary WhatsApp-first seller can understand how to start a shop without training, while a buyer can find products and check out without being forced to register.

## Creative direction

The product uses a restrained, editorial marketplace system: warm off-white background, ink text, white surfaces, and one muted amber action colour. The visual language is calm, practical, and premium rather than fashion-retail, luxury, or generic SaaS.

Design references inform principles only:

- clean reusable interactions and deliberate component states;
- editorial composition, clear hierarchy, and product-led imagery;
- small stateful details rather than decorative animation;
- motion that helps explain a transition and disappears under reduced-motion preferences.

No external visual, illustration, code, copy, or branded layout is copied.

## Foundations

### Tokens

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#1C1917` | headings, primary buttons, seller surface |
| Canvas | `#FAFAF9` | page background |
| Paper | `#FFFFFF` | cards and form surfaces |
| Amber | `#A16207` | key action and progress state |
| Border | `#D6D3D1` | quiet structure |
| Muted text | `#475569` | secondary information |

Use Inter for UI and body copy. Retire decorative serif headlines from product navigation and transactional interfaces; plain language and information hierarchy are the primary source of personality.

### Layout and interaction

- Content is centered with 16px mobile gutters, 24px tablet gutters, and 32px desktop gutters.
- Buttons and form controls are at least 44px high.
- Cards use a 16px radius, a visible but quiet border, and no heavy glass effects.
- Motion is limited to 150–250ms opacity/colour/transform feedback. It must respect `prefers-reduced-motion`.
- Every interactive control has a visible keyboard focus state and text labels are never replaced with unexplained icons.

## Information architecture

### Global navigation

The desktop header has a compact brand mark, a product search entry point, one `Sell` link, and compact buyer account/cart controls. The mobile header uses an explicit menu button that opens a small, bounded panel; it must never cover the entire page by default.

### Entry decision

`/sell` becomes the audience entry page. It opens with two equal choices:

1. **Buyer** — then choose `Continue as guest` or `Sign up / sign in`.
2. **Seller** — then choose `Sign up` or `Sign in`.

Buyer guest browsing routes to the marketplace catalogue. Buyer account routes to the existing customer account experience. Seller account and shop setup are never mixed with buyer controls.

### Seller onboarding

Seller sign-up remains two steps:

1. Email, password, and required WhatsApp number.
2. Shop name.

CommercePilot creates the seller's readable shop handle from the name and appends a number only where needed for uniqueness. The link is displayed after setup. Sign-in only requests email and password.

### Buyer marketplace

The home page leads with a plain search question, followed by an editorial grid of real marketplace categories and products. It does not promote a single category such as clothing or claim CommercePilot is the seller. Search results and public shop pages prioritize product title, price, seller name, delivery/ordering method, and clear add-to-bag or WhatsApp actions.

### Seller workspace

The seller dashboard uses a compact application shell:

- Today: setup status, sales snapshot, and next useful action.
- Products: product list and simple product creation form.
- Orders: status, buyer contact, payment and fulfilment state.
- Customers: lightweight customer notes and conversation history.
- Settings: shop name, WhatsApp, order method, and public-link settings.

Pending shops are clearly distinguished from approved/live shops. Empty states teach exactly one next action and do not look like errors.

## Components

Build shared primitives before page-specific work:

- `CommerceHeader` and bounded `MobileMenu`
- `RoleChooser`
- `AuthCard` and labelled `FormField`
- `MarketplaceSearch`
- `ProductCard`, `ShopCard`, and loading skeletons
- `SellerShell`, `StatusPill`, `MetricCard`, `EmptyState`
- `Toast` / inline form feedback

Use existing Tailwind and Next App Router conventions. Do not introduce a component library or animation dependency for this redesign.

## Data and behavior

- Public marketplace and search APIs return only approved shops/products.
- A buyer account is optional until an action requires it (for example order history).
- Seller authentication uses the dedicated `seller` actor. Seller routes verify vendor membership on every request.
- Public shop links use the generated vendor handle and are not exposed as live until approval.
- Existing fee mode, single-seller cart, direct seller payment, and future platform-fee concepts stay intact.

## Accessibility and performance

- Meet 4.5:1 contrast for normal text and preserve semantic heading order.
- Forms retain values and show errors beside the relevant input; submission state is announced.
- Password managers and paste remain enabled.
- Test the key flows at 375px, 768px, 1024px, and 1440px.
- Avoid autoplay, large animated canvases, heavy shaders, or layout-shifting image loads. Images reserve their dimensions and use modern formats where available.

## Verification

Automated coverage will protect generated-handle behavior, seller authentication/membership scope, approved-shop visibility, product ownership boundaries, and single-seller cart enforcement. Manual browser checks cover the Buyer/Seller choice, guest buying, seller signup/signin, keyboard navigation, mobile navigation, and reduced-motion behavior.

The redesign is accepted when those flows work without a full-screen menu overlap, a buyer can browse without creating an account, a seller can complete onboarding without choosing a technical URL, and every screen uses the shared visual tokens.
