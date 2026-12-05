# CommercePilot — start here

Source handoff prepared 27 October 2026. Continue this existing project; do not rebuild it from scratch. This archive includes the current working files, including uncommitted changes, not just the last Git commit.

## What this is

A Nigerian multi-seller marketplace built on a Medusa backend and Next.js/React storefront. Main local page: http://localhost:8001/ng. Backend: http://localhost:9000; admin: http://localhost:9000/app.

Read AGENTS.md before editing. README.md is the upstream starter documentation and has some older setup examples; use the actual package scripts and environment templates as the authority. Historical docs describe earlier designs and verification, not necessarily the current appearance.

## Latest design decisions — preserve these

- Neutral white page background, muted slate blue accents. No bright/flashy colours or peach/sage clothing-brand palette.
- Keep the decorative shopping bags, miniature shop and small stars. They were removed in one iteration, but the user explicitly requested them back.
- Keep the italic second headline, balanced against clean Inter body text.
- Keep the clean left-aligned layout, consistent card proportions, spacing and matching illustration palette. Avoid a fragmented collection of unrelated styles.
- Short entrance and gentle hover animations; respect reduced-motion preferences. No endless floating or flashing.
- Preserve the existing messages and actions: Find your thing, Make it yours, Explore the marketplace, Create your shop, Discover something and Start your shop.

## Main code locations

- apps/storefront/src/styles/globals.css — shared visual system and illustration/motion styles.
- apps/storefront/src/modules/marketplace/components/role-chooser/index.tsx — buyer/seller cards and decorative scenes.
- apps/storefront/src/modules/seller/components/seller-access/index.tsx — entry, seller access and onboarding.
- apps/storefront/src/modules/layout/templates/nav/index.tsx and footer/index.tsx — shared navigation/footer.
- apps/storefront/src/app/[countryCode]/(main)/seller — seller workspace routes.
- apps/backend/src/modules/marketplace — marketplace models and service.
- apps/backend/src/api — seller, storefront and admin endpoints.
- docs/ — product plans, design notes, prior verification and reference material.

## Setup on a new machine

Prerequisites: Node >=22.22.0, pnpm, and PostgreSQL (Docker optional). The root package.json declares pnpm 10.11.1. Recent local installation used pnpm 11.25.0; pnpm-workspace.yaml mirrors the existing React type overrides for compatibility. Do not introduce another package manager or hand-edit the lockfile. If using pnpm 10, let that version regenerate an incompatible lockfile through a normal install and review the resulting diff.

1. Extract this archive and open the CommercePilot folder.
2. Run `pnpm install` at the repository root. Do not copy node_modules from another operating system.
3. Copy apps/backend/.env.template to apps/backend/.env and apps/storefront/.env.template to apps/storefront/.env.local. Generate your own JWT_SECRET and COOKIE_SECRET. Supply your own publishable key; credentials from the original machine are not included.
4. For a NEW local database, run `docker compose up -d commercepilot-postgres` from the root. This uses the project's dedicated Postgres service on port 5434. The example credentials in compose.yaml are development-only; change them before any public deployment. If port 5434 is occupied, change the mapping and DATABASE_URL together. Never reset an existing database just to make setup pass.
5. In apps/backend run `pnpm exec medusa db:migrate`. Inspect the migration/initial-data seed first: apps/backend/src/migration-scripts/initial-data-seed.ts. Verify whether the migration command has already executed it. Do NOT rerun it blindly; it creates a sales channel, region, API key and other records and is not assumed idempotent. If a fresh database is still missing initial data, run `pnpm exec medusa exec ./src/migration-scripts/initial-data-seed.ts` once.
6. Create your own admin using `pnpm exec medusa user -e YOUR_EMAIL -p YOUR_CHOSEN_PASSWORD` from apps/backend. Do not reuse sample credentials in production or commit them.
7. Retrieve/create a publishable API key in Medusa and associate it with the correct sales channel. Set NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY in the storefront's local env file. Verify that a region containing Nigeria (ng) exists; the /ng route requires it.
8. Start two separate terminals: `pnpm run dev` in apps/backend, and `pnpm run dev` in apps/storefront. Allow backend startup to complete before testing the storefront. Backend cold startup was roughly 1–2 minutes locally.
9. Check /health on port 9000 and then http://localhost:8001/ng. A localhost link is not a public deployment and stops working when these processes stop.

The root backend:seed task is not a reliable shortcut: the backend package currently does not define a seed script. Inspect the actual seed files instead. Demo products alone may not appear in the public marketplace until shop approval/ownership requirements are met.

## What is included / excluded

Included: frontend, backend, custom modules and migrations, tests, public/static assets, docs, package manifests, lockfile, Docker Compose config, environment templates, and current working-tree changes.

Excluded: .git history, node_modules, generated Next/Medusa/build output, caches, logs, local .env files, private keys, and the local database. This is a source handoff, not a clone of existing users, products, passwords, orders or sessions. Static files do not recreate database records. Provision a new database or arrange a separate deliberate data migration with the owner.

## Current verification and cautions

- Most recent storefront TypeScript check passed: in apps/storefront, `pnpm exec tsc --noEmit --incremental false`.
- Latest decorative restoration passed that check and git diff whitespace checks; browser access was blocked, so its final visual appearance still needs manual review on desktop and phone.
- Local backend /health and storefront /ng both returned HTTP 200 after restarting the servers on 27 October 2026.
- Prior integration-test records in docs are historical. Do not claim those tests were rerun for this archive.
- Existing customer-profile work is included: backend seller/customers route, customer-profiles.ts and tests; storefront seller/customers page and seller data. Preserve it and review/test it rather than discarding it as unrelated.
- No new deployment, payment test, Git commit or push was performed for this handoff.

## Suggested next work

1. Get both services running with your own configuration.
2. Review the restored blue illustrations, responsive layout and reduced-motion behaviour.
3. Check buyer/seller navigation, account flows, catalogue, cart, and seller ownership/approval boundaries before expanding features.
4. Ask the owner which functional feature to build next; do not silently redesign the accepted visual direction.

The owner also wants to discuss Gmail client outreach separately. No outreach emails have been sent or scheduled, and this handoff is not permission to access or send from their Gmail account.
