# Storefront reference refresh — 24 October 2026

## References

Read the Website References, UI References, Frontend Development Resources, Motion Graphics Development Tools, and Motion Graphics References notes in `C:\Users\LC\Downloads\Bolaji's Workspace`.

Reviewed linked pages at React Bits, BeUI, Bencho, Land-book, Minimal Gallery, Navbar Gallery, Footer Design, CTA Gallery, Motion In Design, 60fps, Grainient, Evil Buttons and Landdding. Bentogrids was attempted but returned no readable content. This was a survey of available page content, not a claim to inspect every gallery example.

Selected directions:

- [React Bits text animations](https://reactbits.dev/c/text-animations): short, staggered heading entrance; implemented with original CSS, no copied dependency.
- [Bencho edge light](https://bencho.dev/blocks/edge-light): restrained interactive card emphasis; adapted as borders, elevation and hover feedback rather than a continuous glow.
- [Minimal Gallery e-commerce](https://minimal.gallery/tag/e-commerce/): generous spacing and a product-first editorial feel.
- [Footer Design large type](https://www.footer.design/styles/large-type): a clear typographic closing section with shopping and seller links.

## Changes

- Warm paper, sage and peach palette with copper accents.
- Large two-line headline pairing sans-serif with italic serif typography.
- Original CSS shopping-bag and miniature-shop illustrations in the existing React role cards.
- Entrance animation, button feedback and small hover interactions. The animation-principles skill informed timing and reduced-motion support.
- Refreshed wordmark, navigation, footer, catalogue hero and product-card styling.
- Two-row navigation below 400px to keep all links accessible without horizontal overflow.
- Existing buyer and seller actions retained; no accounts, orders or products created.
- Mirrored the existing package.json dependency overrides into pnpm-workspace.yaml for the installed pnpm 11 runtime, resolving mismatched React types. No new animation dependency added.

## Checks

- `pnpm exec tsc --noEmit --incremental false` in apps/storefront: passed after aligning dependency overrides.
- `git diff --check`: passed (line-ending warnings only).
- Browser: homepage at 390px and 1280px; catalogue at 320px and 390px. No horizontal overflow after the narrow-header fix.
- Buyer card opens shopping options; Continue as guest opens `/ng/store`.
- Sell navigation opens the seller account form; no form submitted.
- No captured browser console errors at final homepage check.
- Catalogue currently contains zero approved products, so real product-card hover and checkout were not end-to-end tested.

Preview: `C:\Users\LC\.codex\visualizations\2026\10\22\01a16523-3ced-72f1-9f0d-56df4476628a\commercepilot-store-refresh.png`.

Unrelated customer-profile changes and other existing work were preserved. No deployment or commit performed.
