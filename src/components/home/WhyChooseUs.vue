<script setup>
import { computed } from 'vue'
import { imageSrcSet, imageUrl } from '../../utils/images.js'
import { siteContent } from '../../data/siteContent.js'

const home = computed(() => siteContent.value.homePage)
const image = computed(() => home.value.benefitsImage)
</script>

<template>
  <section class="why-choose">

    <div class="why-image">
      <img
        :src="imageUrl(image, 1000, 750)"
        :srcset="imageSrcSet(image, [500, 800, 1000], 750)"
        sizes="(max-width: 700px) calc(100vw - 40px), 45vw"
        alt="Beautiful modern luxury home interior"
        width="1000"
        height="750"
        loading="lazy"
        decoding="async"
      />
    </div>

    <div class="why-content">

      <span class="section-label">{{ home.benefitsEyebrow }}</span>

      <h2>{{ home.benefitsTitle }} <span>{{ home.benefitsTitleAccent }}</span></h2>

      <p>{{ home.benefitsDescription }}</p>

      <div class="why-features">

        <div v-for="(feature, index) in home.benefits" :key="feature.title" class="why-feature">
          <h3>{{ String(index + 1).padStart(2, '0') }}. {{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </div>

      </div>

    </div>

  </section>
</template>
