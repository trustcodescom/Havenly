import { readonly, ref } from 'vue'
import { fetchSanity, sanityConfigured } from '../services/sanity.js'
import { articlesQuery, articleBySlugQuery } from '../services/sanityQueries.js'

const articleState = ref([])
const loadingState = ref(false)
const errorState = ref(null)
export const articles = readonly(articleState)
export const articlesLoading = readonly(loadingState)
export const articlesError = readonly(errorState)
let articlesRequest
const articleRequests = new Map()

export async function loadArticles({ refresh = false } = {}) {
  if (!sanityConfigured) {
    articleState.value = []
    errorState.value = null
    return articleState.value
  }
  if (refresh) articlesRequest = null
  if (articlesRequest) return articlesRequest

  loadingState.value = true
  errorState.value = null
  articlesRequest = fetchSanity(articlesQuery)
    .then((result) => {
      articleState.value = Array.isArray(result) ? result : []
      return articleState.value
    })
    .catch((error) => {
      errorState.value = 'Articles could not be loaded right now.'
      console.error('[Havenly] Sanity article fetch failed.', error)
      return []
    })
    .finally(() => { loadingState.value = false })

  return articlesRequest
}

export async function loadArticleBySlug(slug) {
  if (!sanityConfigured) return null
  if (articleRequests.has(slug)) return articleRequests.get(slug)
  const request = fetchSanity(articleBySlugQuery, { slug }).catch((error) => {
    articleRequests.delete(slug)
    throw error
  })
  articleRequests.set(slug, request)
  return request
}
