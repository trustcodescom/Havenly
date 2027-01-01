<script setup>
import { computed, onMounted } from 'vue'
import { loadPropertyRecords, propertyRecords } from '../../data/propertyRepository.js'
import { imageSrcSet, imageUrl } from '../../utils/images.js'
import { propertyPath } from '../../utils/property.js'
import { siteContent } from '../../data/siteContent.js'

const properties = computed(() => propertyRecords.value.filter((property) => property.featured).slice(0, 3))
const home = computed(() => siteContent.value.homePage)
onMounted(loadPropertyRecords)
</script>

<template>
  <section class="featured-properties">

    <div class="section-heading">
      <span>{{ home.featuredEyebrow }}</span>

      <h2>{{ home.featuredTitle }}</h2>

      <p>{{ home.featuredDescription }}</p>
    </div>

    <div class="property-grid">

      <article
        v-for="property in properties"
        :key="property.id"
        class="property-card"
      >

        <RouterLink :to="propertyPath(property)" class="featured-card-link">
        <div class="property-image">
          <img
            :src="imageUrl(property.image, 800, 600)"
            :srcset="imageSrcSet(property.image, [400, 800, 1200], 600)"
            sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 900px) 45vw, 30vw"
            :alt="`${property.name}, ${property.location}`"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
          >

          <span class="property-type">
            {{ property.listingType === 'buy' ? 'For Sale' : 'For Rent' }}
          </span>
        </div>
        </RouterLink>

        <div class="property-info">

          <span class="property-location">
            {{ property.location }}
          </span>

          <h3><RouterLink :to="propertyPath(property)">{{ property.name }}</RouterLink></h3>

          <div class="property-details">
            <span>{{ property.bedrooms }} Bedrooms</span>
            <span>{{ property.bathrooms }} Bathrooms</span>
          </div>

          <div class="property-bottom">
            <strong>{{ property.priceLabel }}</strong>
          </div>

        </div>

      </article>

    </div>

  </section>
</template>
