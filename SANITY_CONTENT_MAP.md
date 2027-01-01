# Sanity content map

This map identifies the client-editable content in the Vue application and where the public Sanity data is rendered. Published page documents override local copy defaults. Property and agent data keeps its existing local fallback repository.

| Content area | Sanity schema | Vue files | Editable content |
| --- | --- | --- | --- |
| Shared site shell | `siteSettings` | `src/components/layout/Header.vue`, `Footer.vue`, `src/utils/seo.js` | Brand, navigation labels, footer copy, link labels and paths, public footer contact details, default social preview image and SEO defaults. |
| Homepage | `homePage` | `src/components/home/Hero.vue`, `FeaturedProperties.vue`, `WhyChooseUs.vue`, `Stats.vue`, `Testimonials.vue`, `CTA.vue` | Hero copy and poster, featured section copy, benefit copy and image, metrics, testimonial section copy, CTA copy and image. The Home page does not contain the actual customer quotes. Select homepage listings from each property using “Show on homepage”; manage customer quotes in the Testimonials collection. |
| Properties page | `propertiesPage` | `src/pages/Properties.vue`, `src/utils/seo.js` | Listing page hero, listings section heading and SEO. Filters, search, sorting and property cards remain connected to the property repository. |
| About | `aboutPage` | `src/pages/About.vue` | Introduction, story paragraphs and image, mission, vision, values, company team profiles, CTA and SEO. Company profiles are distinct from property agents, who are listing contacts. |
| Contact | `contactPage` | `src/pages/Contact.vue`, `src/components/layout/Footer.vue` | Public email and phone, office address, business hours, social links, map link and image, enquiry subject options, page copy and SEO. Form submission remains local demo behavior. |
| Testimonials | `testimonial` | `src/components/home/Testimonials.vue` | Customer name and photo, quote, optional rating and display order. Studio draft/publish controls decide whether a testimonial appears publicly. |
| Blog landing page | `blogPage` | `src/pages/Blog.vue` | Journal heading, introduction, article list heading, empty state and SEO. |
| Blog articles | `article`, `articleAuthor`, `articleCategory` | `src/pages/Blog.vue`, `src/pages/BlogArticle.vue`, `src/components/ArticleBody.vue`, `src/utils/seo.js` | Article title and slug, featured image, excerpt, rich content, author, date, categories and SEO. Article drafts are hidden from the website. Published articles update canonical, Open Graph, Twitter, BlogPosting JSON-LD and sitemap URLs. |
| Properties and agents | Existing `property`, `agent` | `src/data/propertyRepository.js`, `src/pages/Properties.vue`, `PropertyDetails.vue`, `Favourites.vue`, `src/components/home/FeaturedProperties.vue` | Existing listing details, uploaded photos, agent references and featured selection. New reference numbers are generated and hidden; existing numbers and relationships remain intact. Uploaded images are primary; hidden migration-only image addresses continue to support existing records. Numeric amount, currency and payment period generate the displayed price for new records; imported display labels remain as fallback. Local records remain the fallback when Sanity is unavailable or has no published listings. |

## Studio preview

The Sanity Presentation Tool opens Havenly in a preview iframe and routes page and article documents to their website URLs. Draft preview uses server-only API functions and a short-lived signed cookie. Normal visitors still use published public reads. Configure `SANITY_API_READ_TOKEN` and `SANITY_PREVIEW_COOKIE_SECRET` on the server and set `SANITY_STUDIO_PREVIEW_URL`; see README for local and Vercel setup. Shared preview links are disabled. No click-to-edit overlays are included.

## Studio singleton documents

The Studio structure opens the page documents using fixed IDs: `siteSettings`, `homePage`, `propertiesPage`, `aboutPage`, `contactPage` and `blogPage`. Create and publish each document once. The website queries the published perspective and uses the bundled copy fallback until a singleton is published.

The Contact page can edit form wording and topic choices, but the frontend form does not send submissions to a backend. It is a demo until a submission service is connected.

## Routes

- `/blog` lists published articles and supports category filtering.
- `/blog/<slug>` displays one published article or an accessible not-found state.
- Existing home, properties, property detail, favourites, about and contact routes remain in place.

No write token is used by the website. Browser reads use the public dataset.
