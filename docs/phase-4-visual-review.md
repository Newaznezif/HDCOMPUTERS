# Phase 4 visual review

## Scope

The storefront and management presentation retain the existing Next.js routes and data flows. Shop contact details are presentation fallbacks when the existing settings have no values or still contain the original default address. Configured business settings remain editable and take precedence.

## Baseline findings

- The desktop catalogue used three columns and mobile used one large card per row. Descriptions and repeated model text competed with prices and actions.
- Mobile search was cramped, filters occupied a separate panel, and comparison suggestions wrapped names into narrow columns.
- The hero used a large heading and displayed the former default location. Contact actions were absent when settings were unconfigured.
- Management navigation and horizontally scrolling tables were difficult to use on small screens. Product editing lacked a confirmation before unpublishing.
- Product details placed condition and warranty information farther apart than necessary.

## Design and interaction

The existing dark teal identity is retained with white surfaces, muted green borders and a single teal action color. Headings use a smaller responsive scale, consistent spacing and restrained 10px corners. Product photography uses a consistent 4:3 frame with containment. Desktop catalogue grids use four columns where space permits, with two columns on mobile.

Search remains a standard form. Sorting applies on selection and filters remain available in the expandable mobile panel. Cards retain details, inquiry and comparison actions. Comparison highlights differing values and preserves its scrollable table. The contact pages provide telephone, WhatsApp and address-based directions without displaying fallback coordinates.

The management product list offers client-side search and publication filtering. Mobile uses compact product rows. Unpublishing requests confirmation. These changes use existing actions and do not alter database or authentication behavior.

## Verification

Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`. Browser checks cover navigation, search, filtering, comparison, inquiry, sharing and layout widths. Accessibility scans use axe with WCAG 2 and 2.1 A/AA and 2.2 AA tags. Automated checks are not a WCAG certification.

Management screenshots were produced with temporary local visual fixtures. Authenticated workflows and database writes were not tested. The fixture route is excluded from the deployment.
