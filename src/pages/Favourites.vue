<script setup>
import { ref, computed } from 'vue'
import { properties } from '../data/properties.js'

// GET SAVED FAVOURITES
const getSavedFavourites = () => {
  try {
    return JSON.parse(
      localStorage.getItem('havenly-favourites') || '[]'
    )
  } catch {
    return []
  }
}

const favourites = ref(getSavedFavourites())

// GET PROPERTY DETAILS
const favouriteProperties = computed(() => {
  return properties.filter(property =>
    favourites.value.includes(property.id)
  )
})

// REMOVE FAVOURITE
const removeFavourite = (propertyId) => {
  favourites.value = favourites.value.filter(
    id => id !== propertyId
  )

  localStorage.setItem(
    'havenly-favourites',
    JSON.stringify(favourites.value)
  )
}
</script>

<template>
  <main class="favourites-page">

    <!-- PAGE HERO -->
    <section class="favourites-hero">
      <div class="favourites-hero-content">
        <span>YOUR COLLECTION</span>

        <h1>Saved Properties</h1>

        <p>
          Keep track of the properties you love
          and revisit your favourites whenever you like.
        </p>
      </div>
    </section>


    <!-- SAVED PROPERTIES -->
    <section class="favourites-listings">

      <div class="favourites-heading">
        <div>
          <span>YOUR PERSONAL COLLECTION</span>
          <h2>Your Favourites</h2>
          <p>
            {{ favouriteProperties.length }}
            {{ favouriteProperties.length === 1 ? 'property' : 'properties' }}
            saved
          </p>
        </div>
      </div>


      <!-- PROPERTY GRID -->
      <div
        v-if="favouriteProperties.length"
        class="property-grid"
      >

        <article
          v-for="property in favouriteProperties"
          :key="property.id"
          class="property-card"
        >

          <!-- IMAGE -->
          <div class="property-image">

            <RouterLink
              :to="`/properties/${property.id}`"
              class="property-image-link"
            >
              <img
                :src="property.image"
                :alt="property.name"
              >
            </RouterLink>

            <button
              type="button"
              class="favourite-btn active"
              @click="removeFavourite(property.id)"
              aria-label="Remove from favourites"
              title="Remove from favourites"
            >
              ♥
            </button>

            <span class="property-type">
              {{ property.listingType === 'buy' ? 'For Sale' : 'For Rent' }}
            </span>

          </div>


          <!-- PROPERTY INFORMATION -->
          <RouterLink
            :to="`/properties/${property.id}`"
            class="property-info property-info-link"
          >

            <span class="property-location">
              {{ property.location }}
            </span>

            <h3>{{ property.name }}</h3>

            <div
              v-if="
                property.type !== 'Land' &&
                property.type !== 'Commercial Property'
              "
              class="property-details"
            >
              <span>{{ property.bedrooms }} Bedrooms</span>
              <span>{{ property.bathrooms }} Bathrooms</span>
            </div>

            <div class="property-bottom">
              <strong>{{ property.priceLabel }}</strong>
            </div>

          </RouterLink>

        </article>

      </div>


      <!-- EMPTY STATE -->
      <div
        v-else
        class="favourites-empty"
      >

        <div class="empty-icon">
          ♡
        </div>

        <h3>No Saved Properties Yet</h3>

        <p>
          You haven't saved any properties yet.
          Explore our collection and save the properties
          that interest you.
        </p>

        <RouterLink
          to="/properties"
          class="search-btn"
        >
          Explore Properties
        </RouterLink>

      </div>

    </section>

  </main>
</template>