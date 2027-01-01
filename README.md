# Havenly

Havenly is a Vue 3 real estate discovery site built with Vite and Vue Router. It includes property browsing and detail pages, search and sorting, saved favourites, about and contact pages, and a video hero on the home page.

## Local development

```sh
npm ci
npm run dev
```

Create a production bundle and generate `robots.txt` plus `sitemap.xml` with:

```sh
npm run build
npm run preview
```

The build lists the home, properties, about and contact pages, plus each property detail page in the sitemap. Set `VITE_SITE_URL` to the canonical public origin when it differs from `https://havenly.com`. Vercel builds use `VERCEL_URL` when `VITE_SITE_URL` is unset.

## SEO and media

Route changes update page titles, descriptions, canonical links, Open Graph and Twitter card tags, robots directives, and JSON-LD organization, website and breadcrumb data. Property links use readable names and old numeric property links redirect to their readable URL. Favourites pages are marked `noindex` because their contents are stored locally for each visitor.

The app remains a client-rendered Vue SPA. The host must serve `index.html` for application routes (configured in `vercel.json`). Search crawlers that do not render JavaScript will still receive the home shell for deep links; use prerendering or server rendering if reliable indexing by those crawlers becomes a requirement.

Property photos are served by Unsplash with responsive width, modern format negotiation and quality settings. The home hero uses the supplied 720p MP4 as a fallback, a lower resolution mobile rendition, a poster image and WebM sources where supported. It pauses for visitors who request reduced motion.

## Contact form

The contact form performs browser validation and shows an accessible confirmation for this portfolio demo. It does not send submissions to a server. Add a form endpoint before using the site to receive real enquiries.

## Sanity CMS

The Vue site uses public, published reads from Sanity project `943vf2bn`, dataset `production`. Normal website visitors do not use a token. Copy the root `.env.example` to `.env.local` and configure `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`. Copy `studio/.env.example` to `studio/.env.local` and configure `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`, and `SANITY_STUDIO_PREVIEW_URL`. These environment files are ignored by Git.

Install and run Studio with `npm install --prefix studio` and `npm run dev --prefix studio`. Run the Vue site with `npm run dev`. The Studio structure groups page settings, property listings, testimonials, and blog content; authors and categories appear before articles. Sanity's native draft and published states are used; ordinary website visitors only receive published content.

Create and publish the `Site settings`, `Home page`, `Properties page`, `About page`, `Contact page` and `Blog page` singleton documents from their Studio entries. Until a page document is published, the site displays its local copy fallback. Property and agent fallback data remains available if the public query is unavailable or returns no listings. New property and agent reference numbers are generated when a document is created; those internal values are hidden from editors. Existing numbers, property addresses, agent links and migrated image addresses are retained.

### Private draft preview

The Studio includes Sanity's Presentation Tool and opens the Havenly site in a preview iframe. Draft content is served only after the server validates Sanity's short-lived preview secret. The browser never receives the Sanity read token, and the public site continues to query the published perspective. Long-lived shared preview links are disabled in the Studio.

To enable draft preview locally, add these server-only values to the ignored root `.env.local` file:

- `SANITY_PROJECT_ID=943vf2bn`
- `SANITY_DATASET=production`
- `SANITY_API_READ_TOKEN` with read access to drafts and preview-secret documents
- `SANITY_PREVIEW_COOKIE_SECRET` with a randomly generated value of at least 32 bytes

Do not prefix either secret with `VITE_`. The token and cookie secret are used only by the local Vite API middleware or the serverless preview endpoints. The Studio's `SANITY_STUDIO_PREVIEW_URL` should match the site origin being previewed. Local preview uses `http://localhost:5173` by default.

For a Vercel deployment, set the same four server-only environment variables in Vercel project settings and set `SANITY_STUDIO_PREVIEW_URL` in the Studio deployment environment to the deployed Havenly origin. The `api/sanity-preview/*` functions provide the preview handshake and read-only draft query proxy. A different hosting provider needs equivalent server endpoints; a static-only host cannot serve private draft preview on its own. Editors must have permission to create Sanity preview-secret drafts. Preview sessions expire after one hour; the preview banner includes an exit link. No deployment or production content changes are performed by this repository setup.

The preview workflow shows saved draft changes before publishing. It does not add click-to-edit overlays. An editor may need to refresh the preview after a draft autosaves to see the latest change.

### Browser CORS

The browser origin must be on the project's Sanity CORS allowlist. Keep credentials disabled for public reads and add only exact origins you use. The configured origins are `http://localhost:5173`, `http://127.0.0.1:5173` and `https://havenly.com`. Add a different deployment origin separately if needed; do not use a wildcard.

### Content types

- Page documents: site settings, home, about, contact and blog.
- Property content: properties and agents, with published property references.
- Social proof: testimonials, ordered by the editor and displayed on the homepage when published. The Home page's testimonial group changes section copy; the Testimonials collection holds customer quotes.
- Journal: articles with rich text, authors, categories, featured images and SEO fields.
- About page team profiles are a separate company team list. Property agents are listing contacts and can be assigned to multiple properties.

The blog listing is `/blog`; published articles use `/blog/<slug>`. The production build adds published article paths to the sitemap when the public Sanity project settings are configured. **The contact form is currently a frontend demo. It validates fields and shows a confirmation in the browser, but it does not send messages to a backend, email address, or Sanity. Do not use it to receive real enquiries until a submission service is connected.**

### Import existing listings

The importer uses stable IDs and `createIfNotExists`, so rerunning it does not replace existing property or agent documents. To run it locally from PowerShell, use `./scripts/run-sanity-import.ps1`. It prompts for the Editor API token without echoing it, temporarily sets process environment variables for the import command, then removes those variables and clears/disposes the secure input. The token is not saved in the project. It is briefly present in the PowerShell process environment and inherited by the `npm.cmd` and Node child processes; never use a `VITE_` token variable or put a write token in browser configuration.
