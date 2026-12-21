# Storefront design review

## Evidence and priorities

The production homepage was inspected in the browser. Screens for the deployed commit were also captured from a local production build at 1440, 768 and 390 pixels. Local capture was used because the capture browser could not resolve the public hostname. The signed-in management screens require a configured Supabase project and administrator credentials.

1. The catalogue presented all filters before the results. Search, category, brand and sorting now appear first, with additional filters in a native disclosure.
2. The homepage photograph and headline competed for attention. The revised hero uses a cropped, credited photograph and a direct catalogue action. Category icons provide consistent navigation.
3. Product details and comparison needed clearer grouping. Specifications now have named sections, sharing is disclosed on demand, and comparison highlights differing rows.
4. Contact, location and management login used sparse generic panels. Shared surfaces and navigation establish clearer hierarchy. Management navigation marks the current section.

## Foundations

Semantic tokens live in `app/globals.css`. The ink and dark surfaces use deep blue-green, the brand action uses teal, and warm neutral surfaces support the photographs. Success and error have dedicated colors. The system uses Segoe UI with system fallbacks, a fluid heading scale, 8–64px spacing, 8–24px corners and restrained hover elevation. Layouts adapt at 1000px and 700px. Native controls, visible focus, a skip link, labeled navigation, 44px primary controls and reduced-motion rules support accessibility.

## Scope

The design was implemented in the existing Next.js application using local CSS tokens and reusable components. UX Prototype generated default tokens were consulted, with project-specific CSS aliases and values. No saved owner system was supplied. The visual review does not establish full WCAG 2.2 AA conformance. Authenticated management and database operations require the existing Supabase configuration and authorized credentials.
