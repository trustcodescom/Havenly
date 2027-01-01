import { propertyIdFromParam } from './property.js'
import { imageUrl } from './images.js'
import { loadArticleBySlug } from '../data/articleRepository.js'
import { loadSiteContent, siteContent } from '../data/siteContent.js'

const defaultImage = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=78'
let metadataRequest = 0

function siteOrigin() {
  const configuredOrigin = import.meta.env.VITE_SITE_URL
  return (configuredOrigin || window.location.origin).replace(/\/+$/, '')
}

function upsertMeta(attribute, key, content) {
  let element = [...document.head.querySelectorAll('meta')]
    .find((candidate) => candidate.getAttribute(attribute) === key)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }

  element.setAttribute('content', content)
}

function setCanonical(path, origin) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.append(element)
  }

  element.href = new URL(path, `${origin}/`).toString()
}

function setStructuredData(path, origin, pageName, { article, settings, contact } = {}) {
  const elementId = 'havenly-structured-data'
  let element = document.getElementById(elementId)
  if (!element) {
    element = document.createElement('script')
    element.id = elementId
    element.type = 'application/ld+json'
    document.head.append(element)
  }

  const items = [{
    '@type': 'ListItem',
    position: 1,
    name: 'Home',
    item: `${origin}/`,
  }]

  if (path.startsWith('/properties')) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Properties', item: `${origin}/properties` })
    if (path !== '/properties') {
      items.push({ '@type': 'ListItem', position: 3, name: pageName, item: `${origin}${path}` })
    }
  } else if (path.startsWith('/blog/')) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Journal', item: `${origin}/blog` })
    items.push({ '@type': 'ListItem', position: 3, name: pageName, item: `${origin}${path}` })
  } else if (path !== '/') {
    items.push({ '@type': 'ListItem', position: 2, name: pageName, item: `${origin}${path}` })
  }

  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: settings.brandName || 'HAVENLY',
      url: `${origin}/`,
      logo: `${origin}/favicon.svg`,
      email: contact.email,
      ...(contact.officeAddress ? {
        address: {
          '@type': 'PostalAddress',
          streetAddress: contact.officeAddress,
          addressCountry: 'NG',
        },
      } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: settings.brandName || 'HAVENLY',
      url: `${origin}/`,
      inLanguage: 'en-NG',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    },
  ]

  if (article) {
    const articleImage = imageUrl(article.featuredImage, 1200, 630, 80)
    data.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.seoDescription || article.excerpt,
      datePublished: article.publishedAt,
      mainEntityOfPage: `${origin}${path}`,
      ...(article.author?.name ? { author: { '@type': 'Person', name: article.author.name } } : {}),
      ...(articleImage ? { image: [articleImage] } : {}),
      ...(article.categories?.[0]?.title ? { articleSection: article.categories[0].title } : {}),
      publisher: { '@type': 'Organization', name: settings.brandName || 'HAVENLY', url: `${origin}/` },
    })
  }

  element.textContent = JSON.stringify(data)
}

export async function updatePageSeo(route) {
  const request = ++metadataRequest
  const pageMeta = {
    home: {
      title: 'Havenly | Find a Place to Call Home',
      description: 'Explore homes, apartments and land for sale or rent across Lagos, Abuja and Port Harcourt with Havenly.',
      image: defaultImage,
      name: 'Home',
    },
    properties: {
      title: 'Properties for Sale and Rent in Nigeria | Havenly',
      description: 'Browse homes, apartments, duplexes and land for sale or rent in Lagos, Abuja and Port Harcourt.',
      image: defaultImage,
      name: 'Properties',
    },
    favourites: {
      title: 'Saved Properties | Havenly',
      description: 'Return to properties saved in your Havenly collection.',
      image: defaultImage,
      name: 'Saved Properties',
      robots: 'noindex,follow',
    },
    about: {
      title: 'About Havenly | A Better Way to Find Home',
      description: 'Learn how Havenly helps people discover homes and property opportunities across Nigeria.',
      image: defaultImage,
      name: 'About Havenly',
    },
    contact: {
      title: 'Contact Havenly | Property Enquiries',
      description: 'Get in touch with Havenly about buying, renting or listing a property in Nigeria.',
      image: defaultImage,
      name: 'Contact',
    },
    'not-found': {
      title: 'Page Not Found | Havenly',
      description: 'The page you requested could not be found. Browse Havenly properties or return to the home page.',
      image: defaultImage,
      name: 'Page Not Found',
      robots: 'noindex,follow',
    },
  }

  await loadSiteContent()
  const settings = siteContent.value.siteSettings
  const contact = siteContent.value.contactPage
  let meta = pageMeta[route.name] || pageMeta['not-found']
  const configuredDefaultImage = imageUrl(settings.defaultSeoImage, 1200, 630, 80)
  if (configuredDefaultImage && meta.image === defaultImage) meta = { ...meta, image: configuredDefaultImage }
  let article

  const pageContent = {
    home: siteContent.value.homePage,
    about: siteContent.value.aboutPage,
    contact: siteContent.value.contactPage,
    blog: siteContent.value.blogPage,
    properties: siteContent.value.propertiesPage,
  }[route.name]
  if (pageContent) {
    meta = {
      ...meta,
      title: pageContent.seoTitle || settings.defaultSeoTitle || meta.title,
      description: pageContent.seoDescription || settings.defaultSeoDescription || meta.description,
      image: imageUrl(pageContent.seoImage, 1200, 630, 80) || meta.image,
    }
  }

  if (route.name === 'property-details') {
    const { loadPropertyRecords } = await import('../data/propertyRepository.js')
    const properties = await loadPropertyRecords()
    const property = properties.find((item) => item.id === propertyIdFromParam(route.params.id))
    meta = property
      ? {
          title: property.seoTitle || `${property.name} in ${property.location} | Havenly`,
          description: property.seoDescription || `${property.name} in ${property.location}, ${property.listingType === 'buy' ? 'for sale' : 'for rent'}. ${property.description}`.slice(0, 160),
          image: imageUrl(property.image, 1200, 630, 80),
          name: property.name,
        }
      : pageMeta['not-found']
  }
  if (route.name === 'blog-article') {
    article = await loadArticleBySlug(String(route.params.slug || ''))
    meta = article
      ? {
          title: article.seoTitle || `${article.title} | Havenly Journal`,
          description: article.seoDescription || article.excerpt,
          image: imageUrl(article.featuredImage, 1200, 630, 80) || defaultImage,
          name: article.title,
        }
      : pageMeta['not-found']
  }

  if (request !== metadataRequest) return

  const origin = siteOrigin()
  const path = route.path || '/'
  const canonical = new URL(path, `${origin}/`).toString()
  const image = meta.image.startsWith('http')
    ? meta.image
    : new URL(meta.image, `${origin}/`).toString()

  document.title = meta.title
  upsertMeta('name', 'description', meta.description)
  upsertMeta('name', 'robots', meta.robots || 'index,follow')
  upsertMeta('property', 'og:type', article ? 'article' : 'website')
  upsertMeta('property', 'og:site_name', settings.brandName || 'HAVENLY')
  upsertMeta('property', 'og:title', meta.title)
  upsertMeta('property', 'og:description', meta.description)
  upsertMeta('property', 'og:url', canonical)
  upsertMeta('property', 'og:image', image)
  upsertMeta('property', 'og:image:alt', `${meta.name} on Havenly`)
  upsertMeta('property', 'og:image:width', '1200')
  upsertMeta('property', 'og:image:height', '630')
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', meta.title)
  upsertMeta('name', 'twitter:description', meta.description)
  upsertMeta('name', 'twitter:image', image)
  if (article) {
    upsertMeta('property', 'article:published_time', article.publishedAt || '')
    upsertMeta('property', 'article:author', article.author?.name || '')
    upsertMeta('property', 'article:section', article.categories?.[0]?.title || '')
  } else {
    for (const key of ['article:published_time', 'article:author', 'article:section']) {
      document.head.querySelector(`meta[property="${key}"]`)?.remove()
    }
  }
  setCanonical(path, origin)
  setStructuredData(path, origin, meta.name, { article, settings, contact })
}
