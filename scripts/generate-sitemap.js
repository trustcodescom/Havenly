import { mkdir, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { properties } from '../src/data/properties.js'
import { propertyPath } from '../src/utils/property.js'

const buildEnv = loadEnv('production', process.cwd(), 'VITE_')
const configuredUrl = process.env.VITE_SITE_URL || buildEnv.VITE_SITE_URL
const deploymentUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : undefined
const siteUrl = new URL(configuredUrl || deploymentUrl || 'https://havenly.com').origin
const publicPaths = ['/', '/properties', '/about', '/contact', '/blog']
const localPropertyPaths = properties.map(propertyPath)

async function getPropertyPaths() {
  const projectId = process.env.VITE_SANITY_PROJECT_ID || buildEnv.VITE_SANITY_PROJECT_ID
  const dataset = process.env.VITE_SANITY_DATASET || buildEnv.VITE_SANITY_DATASET || 'production'
  if (!projectId) return localPropertyPaths

  try {
    const endpoint = new URL(`https://${projectId}.apicdn.sanity.io/v2025-01-01/data/query/${dataset}`)
    endpoint.searchParams.set('query', '*[_type == "property"]{"id": legacyId, "slug": slug.current}')
    endpoint.searchParams.set('perspective', 'published')
    const response = await fetch(endpoint)
    if (!response.ok) throw new Error(`Sanity returned HTTP ${response.status}`)
    const { result } = await response.json()
    const remotePaths = result
      .filter((property) => Number.isInteger(property.id) && property.slug)
      .map(propertyPath)
    return remotePaths.length ? remotePaths : localPropertyPaths
  } catch (error) {
    console.warn(`Could not read Sanity properties for the sitemap; using local records: ${error.message}`)
    return localPropertyPaths
  }
}

async function getArticlePaths() {
  const projectId = process.env.VITE_SANITY_PROJECT_ID || buildEnv.VITE_SANITY_PROJECT_ID
  const dataset = process.env.VITE_SANITY_DATASET || buildEnv.VITE_SANITY_DATASET || 'production'
  if (!projectId) return []

  try {
    const endpoint = new URL(`https://${projectId}.apicdn.sanity.io/v2025-01-01/data/query/${dataset}`)
    endpoint.searchParams.set('query', '*[_type == "article"]{"slug": slug.current}')
    endpoint.searchParams.set('perspective', 'published')
    const response = await fetch(endpoint)
    if (!response.ok) throw new Error(`Sanity returned HTTP ${response.status}`)
    const { result } = await response.json()
    return result
      .filter((article) => typeof article.slug === 'string' && article.slug.length > 0)
      .map((article) => `/blog/${encodeURIComponent(article.slug)}`)
  } catch (error) {
    console.warn(`Could not read Sanity articles for the sitemap: ${error.message}`)
    return []
  }
}

const paths = [...new Set([...publicPaths, ...await getPropertyPaths(), ...await getArticlePaths()])]
const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const urls = paths.map((path) => `  <url><loc>${escapeXml(new URL(path, `${siteUrl}/`).toString())}</loc></url>`)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
const robots = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`

await mkdir('dist', { recursive: true })
await Promise.all([
  writeFile('dist/sitemap.xml', sitemap),
  writeFile('dist/robots.txt', robots),
])

console.log(`Generated sitemap with ${paths.length} URLs for ${siteUrl}`)
