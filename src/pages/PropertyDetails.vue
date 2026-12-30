<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { properties } from '../data/properties.js'

const route = useRoute()

// GET PROPERTY ID
const propertyId = computed(() => Number(route.params.id))

// FIND PROPERTY
const property = computed(() => {
  return properties.find(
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
            :src="selectedImage"
            :alt="property.name"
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
              :src="image"
              :alt="`${property.name} image ${index + 1}`"
              loading="lazy"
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

            <span class="amenity-check">✓</span>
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
                :src="property.agent.image"
                :alt="property.agent.name"
                class="agent-image"
            >

            <div>
                <h3>{{ property.agent.name }}</h3>
                <p>{{ property.agent.role }}</p>
                <span>Agent ID: {{ property.agent.id }}</span>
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

      <h2>Property Not Found</h2>

      <p>The property you're looking for doesn't exist.</p>

      <RouterLink to="/properties">
        Back to Properties
      </RouterLink>

    </section>

  </main>
</template>