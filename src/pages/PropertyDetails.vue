<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { loadPropertyRecords, propertyRecords } from '../data/propertyRepository.js'
import { imageSrcSet, imageUrl } from '../utils/images.js'
import { propertyIdFromParam } from '../utils/property.js'

const route = useRoute()
onMounted(loadPropertyRecords)

// GET PROPERTY ID
const propertyId = computed(() => propertyIdFromParam(route.params.id))

// FIND PROPERTY
const property = computed(() => {
  return propertyRecords.value.find(
    item => item.id === propertyId.value
  )
})

// SELECTED GALLERY IMAGE
const selectedImage = ref('')

// GET PROPERTY IMAGES
const propertyImages = computed(() => {
  if (!property.value) return []

  return property.value.images?.length
    ? property.value.images
    : [property.value.image]
})

// SET FIRST IMAGE WHEN PROPERTY CHANGES
watch(
  propertyImages,
  (images) => {
    selectedImage.value = images[0] || ''
  },
  { immediate: true }
)

// CHANGE MAIN IMAGE
const changeImage = (image) => {
  selectedImage.value = image
}
</script>

<template>
  <main class="property-details-page">

    <template v-if="property">

      <!-- PROPERTY HEADER -->
      <section class="details-header">

        <div class="details-header-top">

          <div class="details-title">

            <span class="details-category">
              {{ property.listingType === 'buy' ? 'FOR SALE' : 'FOR RENT' }}
            </span>

            <h1>{{ property.name }}</h1>

            <p class="details-location">
              {{ property.location }}
            </p>

          </div>

          <div class="details-price">
            <span>Property Price</span>
            <h2>{{ property.priceLabel }}</h2>
          </div>

        </div>

      </section>


      <!-- PROPERTY GALLERY -->
      <section class="details-gallery">

        <!-- MAIN IMAGE -->
        <div class="main-property-image">

          <img
            :key="selectedImage"
            :src="imageUrl(selectedImage, 1400, 900)"
            :srcset="imageSrcSet(selectedImage, [640, 960, 1400], 900)"
            sizes="(max-width: 768px) 90vw, 88vw"
            :alt="`${property.name} in ${property.location}`"
            width="1400"
            height="900"
            fetchpriority="high"
            decoding="async"
          >

        </div>

        <!-- IMAGE THUMBNAILS -->
        <div
          v-if="propertyImages.length > 1"
          class="property-thumbnails"
        >

          <button
            v-for="(image, index) in propertyImages"
            :key="image"
            type="button"
            class="thumbnail-btn"
            :class="{ active: selectedImage === image }"
            @click="changeImage(image)"
            :aria-label="`View property image ${index + 1}`"
            :aria-pressed="selectedImage === image"
          >

            <img
              :src="imageUrl(image, 240, 160)"
              :alt="`${property.name} image ${index + 1}`"
              width="240"
              height="160"
              loading="lazy"
              decoding="async"
            >

          </button>

        </div>

      </section>


      <!-- PROPERTY OVERVIEW -->
      <section class="property-overview">

        <div class="overview-item">
          <span>Bedrooms</span>
          <strong>
            {{ property.bedrooms || 'N/A' }}
          </strong>
        </div>

        <div class="overview-item">
          <span>Bathrooms</span>
          <strong>
            {{ property.bathrooms || 'N/A' }}
          </strong>
        </div>

        <div class="overview-item">
          <span>Property Type</span>
          <strong>{{ property.type }}</strong>
        </div>

        <div class="overview-item">
          <span>Listing</span>
          <strong>
            {{ property.listingType === 'buy' ? 'For Sale' : 'For Rent' }}
          </strong>
        </div>

      </section>


      <!-- PROPERTY DESCRIPTION -->
      <section class="property-description">

        <div class="section-heading">
          <span>PROPERTY DETAILS</span>
          <h2>About This Property</h2>
        </div>

        <p>{{ property.description }}</p>

      </section>


      <!-- PROPERTY AMENITIES -->
      <section class="property-amenities">

        <div class="section-heading">
          <span>COMFORT & CONVENIENCE</span>
          <h2>Property Amenities</h2>
        </div>

        <div class="amenities-grid">

          <div
            v-for="amenity in property.amenities"
            :key="amenity"
            class="amenity-item"
          >

            <span class="amenity-check" aria-hidden="true">✓</span>
            <span>{{ amenity }}</span>

          </div>

        </div>

      </section>

      <!-- AGENT INFORMATION -->
        <section
        v-if="property.agent"
        class="agent-section"
        >
        <div class="section-heading">
            <span>YOUR PROPERTY CONTACT</span>
            <h2>Meet the Agent</h2>
        </div>

        <div class="agent-card">

            <div class="agent-information">
            <img
                :src="imageUrl(property.agent.image, 300, 300)"
                :alt="property.agent.name"
                class="agent-image"
                width="300"
                height="300"
                loading="lazy"
                decoding="async"
            >

            <div>
                <h3>{{ property.agent.name }}</h3>
                <p>{{ property.agent.role }}</p>
            </div>
            </div>

            <div class="agent-contact">
            <p>
                <strong>Phone:</strong>
                {{ property.agent.phone }}
            </p>

            <p>
                <strong>Email:</strong>
                {{ property.agent.email }}
            </p>
            </div>

        </div>
        </section>
    </template>


    <!-- PROPERTY NOT FOUND -->
    <section v-else class="property-not-found">

      <h1>Property Not Found</h1>

      <p>The property you're looking for doesn't exist.</p>

      <RouterLink to="/properties">
        Back to Properties
      </RouterLink>

    </section>

  </main>
</template>
