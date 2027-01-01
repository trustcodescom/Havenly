# Havenly website audit

## Starting point

- The supplied project is a Vue 3 and Vite single page application with Vue Router history mode and a Vercel rewrite for deep links.
- The provided baseline Lighthouse results were mobile 63 Performance, 95 Accessibility, 100 Best Practices and 83 SEO; desktop 93, 95, 100 and 83. These results were supplied in the brief and were not remeasured here.
- The original production build completed. Its initial JavaScript bundle was about 132 kB (46.6 kB gzip) and CSS was about 37 kB (6.4 kB gzip).
- The final build completed with the main JS entry at 103.2 kB (39.3 kB gzip), route-level chunks, and 38.3 kB CSS (6.6 kB gzip). The homepage, listing data and other pages are split into separate chunks.

## Findings ranked by impact

| Priority | Finding | Effect |
| --- | --- | --- |
| High | The app had one static document title and no route descriptions, canonicals, social cards, robots file or sitemap. Property pages depended on client rendering and used numeric URLs. | Search results and social previews lacked page specific information; property URLs were harder to understand and discover. |
| High | The home background video was 8,651,712 bytes, 1280 × 720, 46.5 seconds and about 1.49 Mb/s. It had no poster or responsive source. | A large resource could compete with the first screen, especially on mobile. The input was already 720p and reasonably encoded; an H.264 desktop re-encode at CRF 23 grew to 10,245,455 bytes, so that result was rejected. |
| High | Home search dropdowns had no submit action and did not pass selections to the listing page. The listing type selector initially selected Apartment because it had no all-types option. | Visitors could not use the home search and listings appeared filtered before a visitor selected a filter. |
| Medium | Several property photos used one remote size without responsive candidates or consistent dimensions, and some below-fold images were not lazy loaded. | Larger than needed image responses and avoidable layout shifts could affect mobile rendering. |
| Medium | The site removed some control outlines, used a low contrast gold for text and buttons, and used low contrast form placeholders. Favourites were not reachable from the mobile header. | Keyboard focus, small text and mobile navigation were less usable. |
| Medium | Unused scroll handling in the header updated state that was never applied. The router had no fallback route. | Unneeded scroll work and an empty layout for unknown paths. |
| Manual | The contact form is a front-end demo and the displayed social links are placeholders. Contact phone numbers in the footer and contact page do not match. | Real enquiry delivery and contact details need confirmation before public launch. |

## Changes made

- Added route-specific title, description, canonical, robots, Open Graph and Twitter metadata, JSON-LD for Havenly, the website and breadcrumbs, readable property URLs, a 404 page, and build-generated `robots.txt` and `sitemap.xml`.
- Connected the home search to listing filters and URL query parameters. Added an all-types option, shareable filters, accessible result announcements and working links from featured cards.
- Added a 480p mobile video rendition, a 45 kB WebP frame poster, WebM renditions, metadata preload behavior and reduced-motion playback handling. The 720p desktop WebM is 7.59 MB (12% smaller than the input); the 480p mobile WebM is 3.84 MB (56% smaller), with an H.264 mobile fallback at 4.82 MB. SSIM against the source measured 0.984 at 720p and 0.978 against a 480p downscale. The supplied video remains the MP4 fallback because a desktop H.264 re-encode was larger than the input.
- Added responsive Unsplash image candidates with modern format negotiation, explicit dimensions, lazy loading for below-fold media and high priority loading for the property detail image.
- Property images are remote Unsplash URLs, so the project applies responsive sizing and format/quality parameters at request time rather than keeping duplicate converted image files in the repository.
- Moved Google Fonts out of CSS `@import`, added preconnects, keyboard focus styling, reduced-motion CSS, higher contrast accent styles and form autocomplete/live status.
- Added a mobile Favourites link, removed unused header scroll work and added browser storage error handling.
- Removed the unused Vue/Vite starter demo component and its SVG sprite/logo files.

## Deployment notes

- Set `VITE_SITE_URL` to the exact production origin unless the deployment environment supplies `VERCEL_URL`. This value is used for the sitemap; browser canonicals use the configured origin or the current deployed origin.
- The app remains a client-rendered SPA to preserve the existing architecture. Search engines that render JavaScript can process the route metadata and property links. Use prerendering or SSR if broader crawler coverage is needed.
- Lighthouse was not rerun, so this work does not claim new scores. The current production build is checked separately after the media and code changes.
