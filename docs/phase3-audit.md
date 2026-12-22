# Phase 3 production readiness audit

## Scope and evidence

Baseline `badaf9258901b98b52f4e6dbeea295b49dd263fa` uses Next.js App Router, server actions, Supabase SSR cookie sessions, Postgres RLS and public Storage for product images. Public pages fall back to explicitly marked starter examples without credentials. The Supabase connection's project list contains no HD Computers project. The production schema, migration history, policies, storage, backups and authenticated workflows therefore remain unverified. SQL files 001–003 are present in Git, which does not establish that they ran.

## Priorities before business use

1. **Blocker** — Connect the intended Supabase project and configure the three documented public environment variables in Vercel. Confirm migration history and actual schema, RLS, grants and bucket policies. Provision an authorized admin and test with anonymous, ordinary authenticated and admin accounts in a separate test environment. Verify backup and restore procedures.
2. **High** — Review tokens have no expiry in migration 001. Public submission is exposed through an RPC and has no durable abuse controls. Add expiry and enforce it in the database. Assess gateway-level rate limits before launch.
3. **High** — Settings accept arbitrary social JSON and URLs, and uploads can leave orphaned objects on a subsequent update failure. Validate settings and improve upload feedback. Validate stock and sales under concurrent database sessions before launch.
4. **Medium** — Sale recording uses an atomic conditional stock update and transaction, with constraints and a movement trigger. Test actual concurrency and rollback against Postgres. Direct admin stock edits are logged without an actor identity. Historical sales prevent hard deletion, so the existing unpublish workflow preserves records.
5. **Medium** — Public product QR codes contain product URLs, while purchase links contain random tokens stored as hashes. Prevent token leakage through referrers and document link handling. Test token reuse and expiry against the database.
6. **Medium** — Public examples carry sample labels and cannot be sold through the sale function. Replace or unpublish samples with verified business data before launch. Check keyboard use, contrast and performance in a real browser; full WCAG conformance and field Core Web Vitals remain unverified.

## Access model

The app checks `auth.getUser()` and membership in `admins` for admin actions. SQL enables RLS on all application tables, limits public reads to published products, settings and approved reviews, and restricts writes to administrators or narrowly scoped transactional functions. The public image bucket limits size and MIME types and permits administrator inserts and deletes. These are code-level findings until checked against the live database. No service-role key is used by the application.

## Changes and verification

- Added a migration that expires review links 90 days after creation and validates sale inputs inside the transactional function. Existing links receive an expiry based on their creation date. Apply this migration only after checking the live migration history and approving its effect on older links.
- New private review links carry the token in the URL fragment, reducing exposure in HTTP request logs. Legacy links remain supported. Review pages use no-referrer and no-index settings.
- Added bounded, best-effort per-instance review throttling. Direct database RPC calls and distributed traffic bypass this application limit. Configure a shared gateway limit before launch.
- Added settings validation, clearer validation and upload messages, and best-effort cleanup when an uploaded image cannot be attached.
- Local PostgreSQL tests use a simulated Supabase Auth and Storage schema. They cover migrations, anonymous and non-admin restrictions, admin product/settings/moderation operations, stock updates, failed-sale rollback, expired and reused tokens. This single-session runtime cannot establish concurrent transaction behavior or validate real Supabase Auth and Storage.
- TypeScript, ESLint, unit tests, production build and npm audit passed locally. The npm audit reported no known vulnerabilities at the time of checking.
- Automated axe checks found no violations on the homepage, catalogue, product, comparison, contact, location, login and review pages at 390 and 1440 pixels. Keyboard and screen-reader testing still needs human review.
- Local headless Chromium measurements showed zero observed layout shift and homepage LCP of approximately 420 ms at 390 pixels and 96 ms at 1440 pixels. These warm localhost measurements are not production Core Web Vitals.
- Browser regression checks covered mobile navigation, search, filtering, comparison, inquiry links, QR display, review-link hydration and layouts from 320 to 1920 pixels.

## Remaining verification

No HD Computers Supabase project or test account was available to the connected tooling. No hosted migration was applied. Verify real login/logout, image upload and all admin workflows with an authorized test account, run concurrent sales against a staging database, and inspect live RLS and storage policies. Check backup restoration, production monitoring, gateway limits, keyboard and screen-reader behavior, and field Core Web Vitals. Local browser checks cannot establish WCAG conformance or field performance.
