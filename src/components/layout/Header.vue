<script setup>
import { computed, onMounted, ref } from 'vue'
import { loadSiteContent, siteContent } from '../../data/siteContent.js'

const menuOpen = ref(false)
const closeMenu = () => { menuOpen.value = false }
const settings = computed(() => siteContent.value.siteSettings)
onMounted(loadSiteContent)
</script>

<template>
  <header class="header">
    <div class="header-container">
      <RouterLink to="/" class="logo" @click="closeMenu">
        {{ settings.brandName }}<span>.</span>
      </RouterLink>

      <nav
        id="primary-navigation"
        :class="['nav', { 'nav-open': menuOpen }]"
        aria-label="Primary navigation"
        @keydown.esc="closeMenu"
      >
        <RouterLink to="/" @click="closeMenu">{{ settings.homeLabel }}</RouterLink>
        <RouterLink to="/properties" @click="closeMenu">{{ settings.propertiesLabel }}</RouterLink>
        <RouterLink to="/about" @click="closeMenu">{{ settings.aboutLabel }}</RouterLink>
        <RouterLink to="/blog" @click="closeMenu">{{ settings.blogLabel }}</RouterLink>
        <RouterLink to="/contact" @click="closeMenu">{{ settings.contactLabel }}</RouterLink>
        <RouterLink to="/favourites" class="mobile-favourites-link" @click="closeMenu">{{ settings.favouritesLabel }}</RouterLink>
      </nav>

      <div class="header-actions">
        <RouterLink to="/favourites" class="favourites-link">{{ settings.favouritesLabel }}</RouterLink>
        <RouterLink to="/contact" class="contact-btn">{{ settings.contactButtonLabel }}</RouterLink>
      </div>

      <button
        type="button"
        class="menu-toggle"
        @click="menuOpen = !menuOpen"
        @keydown.esc="closeMenu"
        :aria-expanded="menuOpen"
        aria-controls="primary-navigation"
        :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>
