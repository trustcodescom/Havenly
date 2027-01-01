export const propertyQuery = `*[_type == "property"] | order(featured desc, legacyId asc) {
  "id": legacyId,
  name,
  "slug": slug.current,
  type,
  listingType,
  city,
  location,
  price,
  currency,
  billingPeriod,
  priceLabel,
  bedrooms,
  bathrooms,
  "image": coalesce(image, imageUrl),
  "images": coalesce(images, imageUrls),
  featured,
  description,
  seoTitle,
  seoDescription,
  amenities,
  "agent": agent->{
    "id": legacyId,
    name,
    role,
    phone,
    email,
    "image": coalesce(image, imageUrl)
  }
}`

export const siteContentQuery = `{
  "siteSettings": *[_type == "siteSettings" && _id == "siteSettings"][0],
  "homePage": *[_type == "homePage" && _id == "homePage"][0],
  "aboutPage": *[_type == "aboutPage" && _id == "aboutPage"][0],
  "contactPage": *[_type == "contactPage" && _id == "contactPage"][0],
  "blogPage": *[_type == "blogPage" && _id == "blogPage"][0],
  "propertiesPage": *[_type == "propertiesPage" && _id == "propertiesPage"][0],
  "testimonials": *[_type == "testimonial"] | order(displayOrder asc, _createdAt asc) {
    _id, customerName, customerPhoto, testimonialText, rating, displayOrder
  }
}`

export const articleProjection = `{
  _id,
  title,
  "slug": slug.current,
  featuredImage,
  imageAlt,
  excerpt,
  body,
  publishedAt,
  "author": author->{name, role, photo},
  "categories": categories[]->{title, "slug": slug.current},
  seoTitle,
  seoDescription
}`

export const articlesQuery = `*[_type == "article"] | order(publishedAt desc) ${articleProjection}`
export const articleBySlugQuery = `*[_type == "article" && slug.current == $slug][0] ${articleProjection}`

export const previewQueries = Object.freeze({
  properties: propertyQuery,
  siteContent: siteContentQuery,
  articles: articlesQuery,
  articleBySlug: articleBySlugQuery,
})
