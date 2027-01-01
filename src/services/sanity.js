import { createImageUrlBuilder } from '@sanity/image-url'
import { previewQueries } from './sanityQueries.js'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'
const apiVersion = '2025-01-01'

export const sanityConfigured = Boolean(projectId && dataset)
export const sanityImageBuilder = sanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null

let previewStatusRequest

export function checkDraftPreview() {
  if (!previewStatusRequest) {
    previewStatusRequest = fetch('/api/sanity-preview/status', {
      credentials: 'same-origin',
      cache: 'no-store',
    })
      .then((response) => response.ok ? response.json() : { active: false })
      .then((result) => result.active === true)
      .catch(() => false)
  }
  return previewStatusRequest
}

async function fetchPublished(query, params) {
  const endpoint = new URL(`https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}`)
  endpoint.searchParams.set('query', query)
  endpoint.searchParams.set('perspective', 'published')
  for (const [name, value] of Object.entries(params)) {
    endpoint.searchParams.set(`$${name}`, JSON.stringify(value))
  }

  const response = await fetch(endpoint, {
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`Sanity returned HTTP ${response.status}`)

  const payload = await response.json()
  return payload.result
}

export async function fetchSanity(query, params = {}) {
  if (!sanityConfigured) return null

  if (!await checkDraftPreview()) return fetchPublished(query, params)

  const operation = Object.entries(previewQueries).find(([, operationQuery]) => operationQuery === query)?.[0]
  if (!operation) throw new Error('This content is not available in draft preview.')
  const response = await fetch('/api/sanity-preview/query', {
    method: 'POST',
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ operation, params }),
  })
  if (response.status === 401) {
    previewStatusRequest = Promise.resolve(false)
    return fetchPublished(query, params)
  }
  if (!response.ok) throw new Error(`Draft preview returned HTTP ${response.status}`)
  const payload = await response.json()
  return payload.result
}
