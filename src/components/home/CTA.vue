<script setup>
import { computed } from 'vue'
import { imageSrcSet, imageUrl } from '../../utils/images.js'
import { siteContent } from '../../data/siteContent.js'

const home = computed(() => siteContent.value.homePage)
const image = computed(() => home.value.ctaImage)
</script>

<template>
  <section class="cta-section">

    <img
      class="cta-image"
      :src="imageUrl(image, 1600, 900)"
      :srcset="imageSrcSet(image, [800, 1200, 1600], 900)"
      sizes="100vw"
      alt="Beautiful modern luxury home"
      width="1600"
      height="900"
      loading="lazy"
      decoding="async"
    />

    <div class="cta-overlay"></div>

    <div class="cta-content">

      <span>{{ home.ctaEyebrow }}</span>

      <h2>{{ home.ctaTitleFirstLine }}<br>{{ home.ctaTitleSecondLine }}</h2>

      <p>{{ home.ctaDescription }}</p>

      <div class="cta-actions">
        <RouterLink to="/properties" class="cta-primary">
          {{ home.ctaPropertiesLabel }}
        </RouterLink>

        <RouterLink to="/contact" class="cta-secondary">
          {{ home.ctaContactLabel }}
        </RouterLink>
      </div>

    </div>

  </section>
</template>
