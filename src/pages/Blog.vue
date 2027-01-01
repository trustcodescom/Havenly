<script setup>
import { computed, onMounted, ref } from 'vue'
import { articles, articlesError, articlesLoading, loadArticles } from '../data/articleRepository.js'
import { siteContent, loadSiteContent } from '../data/siteContent.js'
import { imageUrl } from '../utils/images.js'

const selectedCategory = ref('')
const content = computed(() => siteContent.value.blogPage)
const categories = computed(() => {
  const unique = new Map()
  for (const article of articles.value) {
    for (const category of article.categories || []) {
      if (category?.slug) unique.set(category.slug, category)
    }
  }
  return [...unique.values()].sort((a, b) => a.title.localeCompare(b.title))
})
const filteredArticles = computed(() => selectedCategory.value
  ? articles.value.filter((article) => article.categories?.some((category) => category.slug === selectedCategory.value))
  : articles.value)

const formatDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(date.valueOf()) ? '' : new Intl.DateTimeFormat('en-NG', { dateStyle: 'long' }).format(date)
}

onMounted(() => {
  loadSiteContent()
  loadArticles()
})
</script>

<template>
  <main class="blog-page">
    <section class="blog-hero">
      <div>
        <span>{{ content.eyebrow }}</span>
        <h1>{{ content.title }}</h1>
        <p>{{ content.description }}</p>
      </div>
    </section>

    <section class="blog-listing" aria-labelledby="blog-listing-title">
      <div class="blog-listing-heading">
        <div>
          <span>{{ content.listingEyebrow }}</span>
          <h2 id="blog-listing-title">{{ content.listingTitle }}</h2>
        </div>
        <label v-if="categories.length" class="blog-category-filter">
          <span>Category</span>
          <select v-model="selectedCategory" aria-label="Filter articles by category">
            <option value="">All categories</option>
            <option v-for="category in categories" :key="category.slug" :value="category.slug">{{ category.title }}</option>
          </select>
        </label>
      </div>

      <p v-if="articlesLoading" class="blog-state" role="status">Loading articles…</p>
      <div v-else-if="articlesError" class="blog-state" role="alert">
        <p>{{ articlesError }}</p>
        <button type="button" class="search-btn" @click="loadArticles({ refresh: true })">Try again</button>
      </div>
      <div v-else-if="!articles.length" class="blog-state">
        <h2>{{ content.emptyTitle }}</h2>
        <p>{{ content.emptyDescription }}</p>
      </div>
      <div v-else-if="!filteredArticles.length" class="blog-state">
        <h2>No articles in this category yet.</h2>
        <button type="button" class="search-btn" @click="selectedCategory = ''">Show all articles</button>
      </div>
      <div v-else class="blog-grid">
        <article v-for="article in filteredArticles" :key="article._id" class="blog-card">
          <RouterLink :to="`/blog/${encodeURIComponent(article.slug)}`" class="blog-card-image-link" :aria-label="`Read ${article.title}`">
            <img
              :src="imageUrl(article.featuredImage, 900, 620)"
              :alt="article.imageAlt || article.title"
              width="900"
              height="620"
              loading="lazy"
              decoding="async"
            >
          </RouterLink>
          <div class="blog-card-content">
            <div class="blog-card-meta">
              <span v-if="article.categories?.length">{{ article.categories[0].title }}</span>
              <time v-if="article.publishedAt" :datetime="article.publishedAt">{{ formatDate(article.publishedAt) }}</time>
            </div>
            <h3><RouterLink :to="`/blog/${encodeURIComponent(article.slug)}`">{{ article.title }}</RouterLink></h3>
            <p>{{ article.excerpt }}</p>
            <RouterLink :to="`/blog/${encodeURIComponent(article.slug)}`" class="blog-read-more">Read article <span aria-hidden="true">↗</span></RouterLink>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>
