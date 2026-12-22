# Phase 2 design and verification

## Baseline

Production at `ca44f98134b4ebc4ab0cf791ee5c941254896477` used the existing Next.js App Router, TypeScript, shared components, local starter catalogue and optional Supabase integration. The baseline was inspected on the production homepage and through browser screenshots of the matching local production build at desktop, tablet and mobile widths.

The original hero gave the product image limited space, the catalogue placed a long filter form ahead of results on small screens, and the management pages lacked a distinct workspace. The redesign keeps the catalogue, product records and ETB formatting, search and filtering, comparison, inquiries, QR codes, authentication, inventory, sales, reviews, settings and Supabase policies and migrations.

## Design changes

- Centralized the temporary brand mark and introduced a shared dark teal, mint and neutral palette with consistent typography and focus styling.
- Gave the homepage a larger product presentation and clearer discovery actions.
- Moved catalogue search and sorting above results, added a desktop filter sidebar and collapsible mobile filters, and exposed active filters.
- Refined product, comparison, contact and location surfaces and added a persistent comparison selection link.
- Added a responsive management workspace, inventory metrics and a product management table using existing records.
- Preserved image credits and reduced-motion support. No dependencies or database changes were introduced.

## Verification

TypeScript, ESLint, the existing test suite and the production build passed. Browser checks covered navigation, search, category filtering, comparison and differences, inquiry links, QR display and layouts at 320, 390, 768, 1280 and 1920 pixels. Browser screenshots were inspected for the public pages and admin login. Authenticated management screens require a configured Supabase instance and an authorized account and were not visually verified.

The design targets WCAG 2.2 AA through semantic controls, focus indicators and responsive layouts. A complete accessibility conformance audit remains outstanding.
