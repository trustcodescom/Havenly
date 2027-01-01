<script setup>
import { computed, onMounted } from 'vue'
import { loadSiteContent, siteContent } from '../../data/siteContent.js'

const settings = computed(() => siteContent.value.siteSettings)
const safeInternalPath = (path) => typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') ? path : '/'
onMounted(loadSiteContent)
</script>

<template>
  <footer class="footer">

    <div class="footer-container">

      <!-- BRAND -->
      <div class="footer-brand">
        <RouterLink to="/" class="footer-logo">
          {{ settings.brandName }}<span>.</span>
        </RouterLink>

        <p>
          {{ settings.footerDescription }}
        </p>
      </div>

      <!-- QUICK LINKS -->
      <div class="footer-column">
        <h3>{{ settings.quickLinksTitle }}</h3>

        <RouterLink v-for="link in settings.quickLinks" :key="`${link.path}-${link.label}`" :to="safeInternalPath(link.path)">
          {{ link.label }}
        </RouterLink>
      </div>

      <!-- PROPERTY LINKS -->
      <div class="footer-column">
        <h3>{{ settings.exploreLinksTitle }}</h3>

        <RouterLink v-for="link in settings.exploreLinks" :key="`${link.path}-${link.label}`" :to="safeInternalPath(link.path)">
          {{ link.label }}
        </RouterLink>
      </div>

      <!-- CONTACT -->
      <div class="footer-column">
        <h3>Get in Touch</h3>

        <p>{{ settings.footerLocation }}</p>
        <a :href="`mailto:${settings.footerEmail}`">{{ settings.footerEmail }}</a>
        <a :href="`tel:${settings.footerPhone.replace(/[^+\d]/g, '')}`">{{ settings.footerPhone }}</a>
      </div>

    </div>

    <!-- BOTTOM -->
    <div class="footer-bottom">
      <p>{{ settings.copyrightText }}</p>

      <p>{{ settings.footerTagline }}</p>
    </div>

  </footer>
</template>
