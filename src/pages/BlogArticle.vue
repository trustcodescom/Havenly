<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ArticleBody from '../components/ArticleBody.vue'
import { loadArticleBySlug } from '../data/articleRepository.js'
import { imageUrl } from '../utils/images.js'

const route = useRoute()
const article = ref(null)
const status = ref('loading')
let requestId = 0

const formatDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(date.valueOf()) ? '' : new Intl.DateTimeFormat('en-NG', { dateStyle: 'long' }).format(date)
}

watch(() => route.params.slug, async (slug) => {
  const request = ++requestId
  article.value = null
  status.value = 'loading'
  try {
    const result = await loadArticleBySlug(String(slug || ''))
    if (request !== requestId) return
    article.value = result
    status.value = result ? 'ready' : 'missing'
  } catch (error) {
    if (request !== requestId) return
    console.error('[Havenly] Sanity article detail fetch failed.', error)
    status.value = 'error'
  }
}, { immediate: true })
</script>

<template>
  <main class="blog-article-page">
    <section v-if="status === 'loading'" class="blog-state" role="status">Loading article…</section>
    <section v-else-if="status === 'error'" class="blog-state" role="alert">
      <h1>We couldn't load this article.</h1>
      <p>Please try again or return to the Havenly journal.</p>
      <RouterLink to="/blog" class="search-btn">Back to articles</RouterLink>
    </section>
    <section v-else-if="status === 'missing'" class="blog-state">
      <h1>Article not found.</h1>
      <p>This article may have been unpublished or moved.</p>
      <RouterLink to="/blog" class="search-btn">Back to articles</RouterLink>
    </section>
    <article v-else-if="article" class="blog-article">
      <RouterLink to="/blog" class="blog-back-link">← All articles</RouterLink>
      <header class="blog-article-header">
        <div class="blog-card-meta">
          <span v-for="category in article.categories || []" :key="category.slug">{{ category.title }}</span>
          <time v-if="article.publishedAt" :datetime="article.publishedAt">{{ formatDate(article.publishedAt) }}</time>
        </div>
        <h1>{{ article.title }}</h1>
        <p class="blog-article-excerpt">{{ article.excerpt }}</p>
        <div v-if="article.author" class="blog-author">
          <img v-if="article.author.photo" :src="imageUrl(article.author.photo, 120, 120)" :alt="article.author.name" width="60" height="60" loading="lazy" decoding="async">
          <div><strong>{{ article.author.name }}</strong><span v-if="article.author.role">{{ article.author.role }}</span></div>
        </div>
      </header>
      <img
        class="blog-article-image"
        :src="imageUrl(article.featuredImage, 1600, 1000)"
        :alt="article.imageAlt || article.title"
        width="1600"
        height="1000"
        fetchpriority="high"
        decoding="async"
      >
      <ArticleBody :value="article.body || []" />
    </article>
  </main>
</template>
