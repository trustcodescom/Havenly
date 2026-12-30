<script setup>
import { ref, computed } from 'vue'
import { properties } from '../data/properties.js'

// SEARCH FILTERS
const selectedLocation = ref('')
const selectedType = ref('')
const selectedListing = ref('')
const selectedSort = ref('featured')

// PROPERTY LISTINGS SECTION
const listingsSection = ref(null)

// FILTER AND SORT PROPERTIES
const filteredProperties = computed(() => {
  let results = properties.filter((property) => {

    // LOCATION FILTER
    const matchesLocation =
      !selectedLocation.value ||
      property.city === selectedLocation.value

    // PROPERTY TYPE FILTER
    const matchesType =
      !selectedType.value ||
      property.type.toLowerCase().includes(
        selectedType.value.toLowerCase()
      )

    // LISTING TYPE FILTER
    const matchesListing =
      !selectedListing.value ||
      property.listingType === selectedListing.value

    return matchesLocation && matchesType && matchesListing
  })

  // SORT BY PRICE: LOW TO HIGH
  if (selectedSort.value === 'price-low') {
    results.sort((a, b) => a.price - b.price)
  }

  // SORT BY PRICE: HIGH TO LOW
  if (selectedSort.value === 'price-high') {
    results.sort((a, b) => b.price - a.price)
  }

  // SORT FEATURED FIRST
  if (selectedSort.value === 'featured') {
    results.sort(
      (a, b) => Number(b.featured) - Number(a.featured)
    )
  }

  return results
})

// SEARCH BUTTON
const searchProperties = () => {
  listingsSection.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

// CLEAR FILTERS
const clearFilters = () => {
  selectedLocation.value = ''
  selectedType.value = ''
  selectedListing.value = ''
  selectedSort.value = 'featured'
}

// FAVOURITES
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

// TOGGLE FAVOURITES
const toggleFavourite = (propertyId) => {
  if (favourites.value.includes(propertyId)) {
    favourites.value = favourites.value.filter(
      id => id !== propertyId
    )
  } else {
    favourites.value.push(propertyId)
  }

  localStorage.setItem(
    'havenly-favourites',
    JSON.stringify(favourites.value)
  )
}
</script>


<template>
  <main class="properties-page">

    <!-- PAGE HERO -->
    <section class="properties-hero">

      <div class="properties-hero-content">

        <span>EXPLORE HAVENLY</span>

        <h1>Find a Property That Feels Like Home.</h1>

        <p>
          Discover exceptional homes, apartments and spaces
          across Nigeria.
        </p>

      </div>

    </section>


    <!-- PROPERTY SEARCH -->
    <section class="properties-search">

      <div class="search-container">

        <!-- LOCATION -->
        <div class="search-field">

          <label for="location">Location</label>

          <select id="location" v-model="selectedLocation">

            <option value="">All Locations</option>
            <option value="lagos">Lagos</option>
            <option value="abuja">Abuja</option>
            <option value="port-harcourt">Port Harcourt</option>

          </select>

        </div>


        <!-- PROPERTY TYPE -->
        <div class="search-field">

          <label for="property-type">Property Type</label>

          <select id="property-type" v-model="selectedType">

            <option value="apartment">Apartment</option>
            <option value="duplex">Duplex</option>
            <option value="detached">Detached House</option>
            <option value="land">Land</option>
            <option value="commercial">Commercial Property</option>

          </select>

        </div>


        <!-- LISTING TYPE -->
        <div class="search-field">

          <label for="listing-type">Listing Type</label>

          <select id="listing-type" v-model="selectedListing">

            <option value="">Buy or Rent</option>
            <option value="buy">Buy</option>
            <option value="rent">Rent</option>

          </select>

        </div>


        <!-- SEARCH ACTIONS -->
        <div class="search-actions">

          <button
            type="button"
            class="search-btn"
            @click="searchProperties"
          >
            Search Properties
          </button>

          <button
            type="button"
            class="clear-btn"
            @click="clearFilters"
          >
            Clear Filters
          </button>

        </div>

      </div>

    </section>


    <!-- PROPERTY LISTINGS -->
    <section
      ref="listingsSection"
      class="property-listings"
    >

      <!-- LISTINGS HEADING -->
      <div class="listings-heading">

        <div>

          <span>EXPLORE OUR COLLECTION</span>

          <h2>Available Properties</h2>

          <p>
            {{ filteredProperties.length }} Properties Found
          </p>

        </div>


        <!-- SORTING -->
        <div class="sort-container">

          <label for="sort-properties">Sort by:</label>

          <select
            id="sort-properties"
            v-model="selectedSort"
          >

            <option value="featured">Featured</option>

            <option value="price-low">
              Price: Low to High
            </option>

            <option value="price-high">
              Price: High to Low
            </option>

          </select>

        </div>

      </div>


      <!-- PROPERTY GRID -->
      <div
        v-if="filteredProperties.length"
        class="property-grid"
      >

        <article
          v-for="property in filteredProperties"
          :key="property.id"
          class="property-card"
        >

          <!-- PROPERTY IMAGE -->
          <div class="property-image">

            <RouterLink
              :to="`/properties/${property.id}`"
              class="property-image-link"
            >
              <img
                :src="property.image"
                :alt="property.name"
                loading="lazy"
              >
            </RouterLink>

            <!-- FAVOURITE BUTTON -->
            <button
              class="favourite-btn"
              :class="{ active: favourites.includes(property.id) }"
              @click="toggleFavourite(property.id)"
              :aria-label="
                favourites.includes(property.id)
                  ? 'Remove from favourites'
                  : 'Add to favourites'
              "
            >
              {{ favourites.includes(property.id) ? '♥' : '♡' }}
            </button>

            <!-- LISTING BADGE -->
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

            <div class="property-details">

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
        class="empty-properties"
      >

        <h3>No Properties Found</h3>

        <p>
          We couldn't find properties matching your selections.
          Try changing your filters.
        </p>

        <button
          type="button"
          class="search-btn"
          @click="clearFilters"
        >
          Clear Filters
        </button>

      </div>

    </section>

  </main>
</template>