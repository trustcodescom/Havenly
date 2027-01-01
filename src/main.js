import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import App from './App.vue'
import './assets/styles/main.css'
import { updatePageSeo } from './utils/seo.js'
import { propertyIdFromParam, propertyPath } from './utils/property.js'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('./pages/Home.vue'),
  },
  {
    path: '/properties',
    name: 'properties',
    component: () => import('./pages/Properties.vue'),
  },
  {
    path: '/properties/:id',
    name: 'property-details',
    component: () => import('./pages/PropertyDetails.vue'),
  },
  {
    path: '/favourites',
    name: 'favourites',
    component: () => import('./pages/Favourites.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('./pages/About.vue'),
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('./pages/Contact.vue'),
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('./pages/Blog.vue'),
  },
  {
    path: '/blog/:slug',
    name: 'blog-article',
    component: () => import('./pages/BlogArticle.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('./pages/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

router.beforeEach(async (to) => {
  if (to.name !== 'property-details') return true

  const { loadPropertyRecords } = await import('./data/propertyRepository.js')
  const properties = await loadPropertyRecords()
  const property = properties.find((item) => item.id === propertyIdFromParam(to.params.id))
  if (!property) return true

  const canonicalPath = propertyPath(property)
  if (to.path !== canonicalPath) {
    return { path: canonicalPath, query: to.query, replace: true }
  }
  return true
})

router.afterEach((to) => {
  updatePageSeo(to)
})

createApp(App).use(router).mount('#app')
