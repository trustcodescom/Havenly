import { createHmac, timingSafeEqual } from 'node:crypto'
import { createClient, validateApiPerspective } from '@sanity/client'
import { validatePreviewUrl } from '@sanity/preview-url-secret'
import { withoutSecretSearchParams } from '@sanity/preview-url-secret/without-secret-search-params'
import { previewQueries } from '../src/services/sanityQueries.js'

const cookieName = 'havenly-preview-session'
const cookieLifetimeSeconds = 60 * 60
const allowedParams = {
  properties: [],
  siteContent: [],
  articles: [],
  articleBySlug: ['slug'],
}

function getHeader(request, name) {
  const value = request.headers?.[name] ?? request.headers?.[name.toLowerCase()]
  return Array.isArray(value) ? value[0] : value
}

function getRequestUrl(request) {
  const host = getHeader(request, 'x-forwarded-host') || getHeader(request, 'host')
  const forwardedProtocol = getHeader(request, 'x-forwarded-proto')
  const protocol = (forwardedProtocol || (host === 'localhost:5173' || host?.startsWith('127.0.0.1:') ? 'http' : 'https'))
    .split(',')[0]
    .trim()
  return new URL(request.url || '/', `${protocol}://${host}`).toString()
}

function json(response, statusCode, value) {
  response.statusCode = statusCode
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store, private')
  response.end(JSON.stringify(value))
}

function cookieValue(request) {
  const header = getHeader(request, 'cookie') || ''
  const pair = header.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${cookieName}=`))
  return pair ? pair.slice(cookieName.length + 1) : ''
}

function signature(payload, secret) {
  return createHmac('sha256', secret).update(payload).digest('base64url')
}

function encodePreviewCookie(perspective, secret) {
  const payload = Buffer.from(JSON.stringify({ perspective, expiresAt: Date.now() + cookieLifetimeSeconds * 1000 })).toString('base64url')
  return `${payload}.${signature(payload, secret)}`
}

function decodePreviewCookie(value, secret) {
  if (!value || !secret) return null
  const separator = value.lastIndexOf('.')
  if (separator <= 0) return null
  const payload = value.slice(0, separator)
  const receivedSignature = value.slice(separator + 1)
  const expectedSignature = signature(payload, secret)
  const received = Buffer.from(receivedSignature)
  const expected = Buffer.from(expectedSignature)
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    if (!Number.isFinite(data.expiresAt) || data.expiresAt < Date.now()) return null
    const perspective = data.perspective
    validateApiPerspective(perspective)
    return { perspective, expiresAt: data.expiresAt }
  } catch {
    return null
  }
}

function setPreviewCookie(request, response, value, maxAge) {
  const url = new URL(getRequestUrl(request))
  const secure = url.protocol === 'https:' || url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  const attributes = [
    `${cookieName}=${value}`,
    'Path=/',
    'HttpOnly',
    `SameSite=${secure ? 'None' : 'Lax'}`,
    `Max-Age=${maxAge}`,
  ]
  if (secure) attributes.push('Secure')
  const partitioned = getHeader(request, 'sec-fetch-dest') === 'iframe'
    && getHeader(request, 'sec-fetch-site') === 'cross-site'
  if (partitioned && secure) attributes.push('Partitioned')

  const existing = response.getHeader?.('Set-Cookie')
  response.setHeader('Set-Cookie', existing ? [...(Array.isArray(existing) ? existing : [existing]), attributes.join('; ')] : attributes.join('; '))
}

function previewClient(env, perspective) {
  const token = env.SANITY_API_READ_TOKEN
  const projectId = env.SANITY_PROJECT_ID || env.VITE_SANITY_PROJECT_ID
  const dataset = env.SANITY_DATASET || env.VITE_SANITY_DATASET || 'production'
  if (!token || !projectId) return null
  return createClient({
    projectId,
    dataset,
    apiVersion: '2025-01-01',
    useCdn: false,
    perspective,
    token,
  })
}

function previewIsConfigured(env) {
  return Boolean(
    (env.SANITY_PROJECT_ID || env.VITE_SANITY_PROJECT_ID)
    && env.SANITY_API_READ_TOKEN
    && Buffer.byteLength(env.SANITY_PREVIEW_COOKIE_SECRET || '') >= 32,
  )
}

async function readRequestBody(request) {
  if (request.body && typeof request.body === 'object') return request.body
  if (typeof request.body === 'string') return JSON.parse(request.body)

  let body = ''
  for await (const chunk of request) {
    body += chunk.toString()
    if (body.length > 32_768) throw new Error('Request too large')
  }
  return body ? JSON.parse(body) : {}
}

function safeRedirectPath(redirectTo, requestUrl) {
  try {
    const source = new URL(requestUrl)
    const destination = withoutSecretSearchParams(new URL(redirectTo || '/', source))
    if (destination.origin !== source.origin) return '/'
    return `${destination.pathname}${destination.search}${destination.hash}`
  } catch {
    return '/'
  }
}

export function createPreviewHandlers(env = process.env) {
  async function enable(request, response) {
    if (request.method !== 'GET') return json(response, 405, { error: 'Method not allowed' })
    if (!previewIsConfigured(env)) {
      return json(response, 503, { error: 'Draft preview is not configured on this server.' })
    }

    try {
      const requestUrl = getRequestUrl(request)
      const client = previewClient(env, 'raw')
      const { isValid, redirectTo, studioPreviewPerspective } = await validatePreviewUrl(client, requestUrl)
      if (!isValid) return json(response, 401, { error: 'The preview link is invalid or expired.' })

      const perspective = studioPreviewPerspective || 'drafts'
      validateApiPerspective(perspective)
      setPreviewCookie(request, response, encodePreviewCookie(perspective, env.SANITY_PREVIEW_COOKIE_SECRET), cookieLifetimeSeconds)
      response.statusCode = 307
      response.setHeader('Cache-Control', 'no-store, private')
      response.setHeader('Location', safeRedirectPath(redirectTo, requestUrl))
      response.end()
    } catch {
      json(response, 500, { error: 'Draft preview could not be opened.' })
    }
  }

  async function disable(request, response) {
    if (request.method !== 'GET') return json(response, 405, { error: 'Method not allowed' })
    setPreviewCookie(request, response, '', 0)
    response.statusCode = 303
    response.setHeader('Cache-Control', 'no-store, private')
    response.setHeader('Location', '/')
    response.end()
  }

  async function status(request, response) {
    if (request.method !== 'GET') return json(response, 405, { error: 'Method not allowed' })
    const active = Boolean(decodePreviewCookie(cookieValue(request), env.SANITY_PREVIEW_COOKIE_SECRET))
    return json(response, 200, { active })
  }

  async function query(request, response) {
    if (request.method !== 'POST') return json(response, 405, { error: 'Method not allowed' })
    if (!previewIsConfigured(env)) {
      return json(response, 503, { error: 'Draft preview is not configured on this server.' })
    }
    const session = decodePreviewCookie(cookieValue(request), env.SANITY_PREVIEW_COOKIE_SECRET)
    if (!session) return json(response, 401, { error: 'Draft preview session is missing or expired.' })

    try {
      const body = await readRequestBody(request)
      const operation = body?.operation
      const allowed = allowedParams[operation]
      const groq = previewQueries[operation]
      if (!allowed || !groq) return json(response, 400, { error: 'Unsupported preview request.' })
      const params = body.params && typeof body.params === 'object' && !Array.isArray(body.params) ? body.params : {}
      if (Object.keys(params).some((key) => !allowed.includes(key))) {
        return json(response, 400, { error: 'Unsupported preview parameters.' })
      }
      if (operation === 'articleBySlug' && (typeof params.slug !== 'string' || params.slug.length > 120)) {
        return json(response, 400, { error: 'A valid article address is required.' })
      }
      const client = previewClient(env, session.perspective)
      if (!client) return json(response, 503, { error: 'Draft preview is not configured on this server.' })
      const result = await client.fetch(groq, params)
      return json(response, 200, { result })
    } catch {
      return json(response, 400, { error: 'Draft preview data could not be loaded.' })
    }
  }

  return { enable, disable, status, query }
}
