import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import App from './App.vue'
import './assets/styles/main.css'

// PAGES
import Home from './pages/Home.vue'
import Properties from './pages/Properties.vue'
import PropertyDetails from './pages/PropertyDetails.vue'
import Favourites from './pages/Favourites.vue'
import About from './pages/About.vue'
import Contact from './pages/Contact.vue'


// ROUTES
const routes = [
  {
    path: '/',
    component: Home
  },
  {
    path: '/properties',
    component: Properties
  },
  {
    path: '/properties/:id',
    component: PropertyDetails
  },
  {
    path: '/favourites',
    component: Favourites
  },
  {
    path: '/about',
    component: About
  },
  {
    path: '/contact',
    component: Contact
  }
]


// ROUTER
const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    return { top: 0 }
  }
})


// CREATE APP
createApp(App)
  .use(router)
  .mount('#app')