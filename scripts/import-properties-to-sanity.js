import { createClient } from '@sanity/client'
import { properties } from '../src/data/properties.js'

const projectId = process.env.SANITY_PROJECT_ID || process.env.VITE_SANITY_PROJECT_ID
const dataset = process.env.SANITY_DATASET || process.env.VITE_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN

if (!projectId || !token) {
  throw new Error('Set SANITY_PROJECT_ID and SANITY_API_TOKEN before importing the local property records.')
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2025-01-01',
  useCdn: false,
})

const toSlug = (name) => name
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const agentDocuments = new Map()
for (const property of properties) {
  const agent = property.agent
  if (!agentDocuments.has(agent.id)) {
    agentDocuments.set(agent.id, {
      _id: `agent-${agent.id}`,
      _type: 'agent',
      legacyId: agent.id,
      name: agent.name,
      role: agent.role,
      phone: agent.phone,
      email: agent.email,
      imageUrl: agent.image,
    })
  }
}

const propertyDocuments = properties.map((property) => ({
  _id: `property-${property.id}`,
  _type: 'property',
  legacyId: property.id,
  name: property.name,
  slug: { _type: 'slug', current: toSlug(property.name) },
  type: property.type,
  listingType: property.listingType,
  city: property.city,
  location: property.location,
  price: property.price,
  priceLabel: property.priceLabel,
  bedrooms: property.bedrooms,
  bathrooms: property.bathrooms,
  imageUrl: property.image,
  imageUrls: property.images,
  featured: property.featured,
  description: property.description,
  amenities: property.amenities,
  agent: { _type: 'reference', _ref: `agent-${property.agent.id}` },
}))

const agents = await Promise.all(
  [...agentDocuments.values()].map((document) => client.createIfNotExists(document)),
)
const listings = await Promise.all(
  propertyDocuments.map((document) => client.createIfNotExists(document)),
)
console.log(`Imported ${agents.length + listings.length} existing Havenly records into ${dataset} (existing document IDs were left unchanged).`)
