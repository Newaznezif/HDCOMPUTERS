# HD Computers

A Next.js App Router storefront and private shop management application for HD Computers, Bole, Addis Ababa. Built with TypeScript, Tailwind CSS, Supabase, Leaflet and OpenStreetMap. No inventory or customer reviews are seeded.

## Local development

Install Node.js 22 or newer and npm. Run `npm ci`, copy `.env.example` to `.env.local`, and run `npm run dev`. Open http://localhost:3000. Without Supabase credentials the public site shows empty inventory and the supplied shop address. Database operations require configuration.

## Supabase setup

1. Create a Supabase project on the Free plan. Check current quotas and terms at https://supabase.com/pricing . Free projects may pause after inactivity.
2. On a fresh project, apply the SQL migrations in filename order. On an existing project, inspect its migration history and schema first. Do not rerun the initial migration. The review-token expiry migration assigns existing links a 90-day lifetime from creation, so review its effect before applying it.
3. In project settings copy the project URL and public anon or publishable key into `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Set `NEXT_PUBLIC_SITE_URL` to the canonical site origin, without a trailing slash. No service-role key is needed.
4. In Authentication > Users create the first user using the dashboard with a strong password and confirm their email. Copy the user's UUID. In SQL editor run `insert into public.admins(user_id) values ('USER_UUID');` with that UUID. Repeat for authorized managers. Disable public signups in Auth settings. Admin membership is controlled through SQL, never through user metadata.
5. Set the Auth site URL to your deployed origin. Sign in at /admin/login. Remove access by deleting the corresponding admins row. Configure contact details and verified coordinates in Business settings.

## Workflows

Create products in /admin/products. Enter specifications individually or as a JSON object for additional fields. Publish when ready. Upload JPEG, PNG or WebP photos after saving. Use the product preview and QR code to share a public listing. Record sales in /admin/sales and copy the one-time review link immediately. The customer submits a review through that link and a manager moderates it in /admin/reviews. A public product QR alone cannot authorize a review. Stock is decremented atomically when a sale is recorded. Unpublish products to retain sales history.

Upload a logo or shop photo in Business settings, then paste the returned storage path into the logo field or photo list. The temporary HD mark is shared through the root layout. Enter verified coordinates to enable the map marker. Until then the site links to a Google Maps search for the supplied Plus Code and address.

## Structure

- `app/` routes, metadata, server actions and styles
- `components/` reusable storefront, manager forms, map and QR
- `lib/` database access, validation and catalogue logic
- `supabase/migrations/` schema, RLS and transactional functions
- `tests/` business logic tests

## Security

Supabase Auth sessions use HTTP cookies. Server actions check the authenticated user and admin membership. RLS independently restricts writes and private data. Public reads are limited to published products, public settings and approved reviews. Sales and token hashes are private. Review links use 32 random bytes, stored as SHA-256 hashes. The database locks tokens during redemption and enforces one review per sale. Sales lock stock through a conditional update. Stock changes are audited. Uploaded files have size and signature checks and bucket MIME restrictions. Images are public, so never upload sensitive material. Keep secrets out of NEXT_PUBLIC variables and Git. Set up infrastructure-level rate limits and monitoring before a public launch. Restrict Supabase Auth signup and monitor abuse.

## Build and verification

Run `npm test`, `npm run test:db`, `npm run typecheck`, `npm run lint` and `npm run build`. The database test runs the migrations in an isolated local PostgreSQL runtime with simulated Supabase roles and storage tables. For integration testing, configure a separate Supabase project and verify login, RLS with anonymous credentials, product uploads, stock changes, sale concurrency and token reuse. No production credentials are included.

See [Phase 3 audit](docs/phase3-audit.md) for verification limits and launch requirements. Store private review links securely and share them only with the purchaser. Configure shared gateway rate limits for review submissions and authentication before launch. Application throttling is per instance and direct RPC access can bypass it.

## Deployment

Vercel supports Next.js deployment from this GitHub repository. Import the repository, set the three environment variables, deploy, then configure the Supabase Auth site URL. **Vercel Hobby is restricted to personal or non-commercial use** under https://vercel.com/legal/terms . A commercial shop requires an eligible plan. Do not deploy this shop on Hobby under those terms.

For zero upfront software cost, run Next.js on an existing machine or server with Node.js and a TLS reverse proxy. Run `npm ci && npm run build`, set the environment variables before building, then run `npm start` behind HTTPS. Supply your own hosting, connectivity, backups and domain as needed. Supabase Free has storage, database and egress limits and can pause projects. OpenStreetMap tiles have a usage policy at https://operations.osmfoundation.org/policies/tiles/ . Monitor usage and arrange compliant hosting as traffic grows.

## Limitations

The catalogue currently loads up to 1,000 published products for filtering. For larger inventories move filtering and pagination into SQL. Image paths are public and uploads can leave orphaned files if a subsequent save fails. Database integration tests require a configured Supabase project. Back up the database and storage independently before production use.

## Starter catalogue upgrade

Apply `supabase/migrations/002_starter_catalogue.sql` after the initial migration on configured projects. It adds ten explicitly marked sample entries without confirmed prices or stock. Then apply `003_approved_listing_prices.sql` to set the approved ETB asking prices for the original starter IDs and slugs. It preserves all inventory and verification fields apart from marking the prices confirmed. With no Supabase configuration, the same examples are read from `lib/starter.json` for preview. Managers can edit a sample, replace its images, enter verified stock and price, and clear the sample flag. Sample entries cannot be sold. Existing products are preserved by the migration.

Photographs are locally hosted WebP conversions of licensed Wikimedia Commons images. Attribution and license links are at /credits. Images illustrate models and do not establish shop inventory. Some example configurations represent older hardware. Confirm operating system support and specifications before publishing real stock.
