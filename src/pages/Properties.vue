<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loadPropertyRecords, propertyRecords } from '../data/propertyRepository.js'
import { imageSrcSet, imageUrl } from '../utils/images.js'
import { propertyPath } from '../utils/property.js'
import { propertyLocationOptions, propertyTypeOptions } from '../utils/propertyFilters.js'
import { loadSiteContent, siteContent } from '../data/siteContent.js'

const route = useRoute()
const router = useRouter()
const queryValue = (key) => typeof route.query[key] === 'string' ? route.query[key] : ''
const locationOptions = computed(() => propertyLocationOptions(propertyRecords.value))
const typeOptions = computed(() => propertyTypeOptions(propertyRecords.value))
const pageContent = computed(() => siteContent.value.propertiesPage)

// SEARCH FILTERS
const selectedLocation = ref(queryValue('location'))
const selectedType = ref(queryValue('type'))
const selectedListing = ref(queryValue('listing'))
const selectedSort = ref(queryValue('sort') || 'featured')

onMounted(() => {
  loadPropertyRecords()
  loadSiteContent()
})

// PROPERTY LISTINGS SECTION
const listingsSection = ref(null)

// FILTER AND SORT PROPERTIES
const filteredProperties = computed(() => {
  let results = propertyRecords.value.filter((property) => {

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

// Keep filters shareable and restore them when a URL is opened directly.
watch(() => route.query, (query) => {
  selectedLocation.value = typeof query.location === 'string' ? query.location : ''
  selectedType.value = typeof query.type === 'string' ? query.type : ''
  selectedListing.value = typeof query.listing === 'string' ? query.listing : ''
  selectedSort.value = typeof query.sort === 'string' ? query.sort : 'featured'
}, { deep: true })

watch([selectedLocation, selectedType, selectedListing, selectedSort], ([location, type, listing, sort]) => {
  const query = { ...route.query }
  for (const [key, value] of Object.entries({ location, type, listing, sort })) {
    if (!value || (key === 'sort' && value === 'featured')) delete query[key]
    else query[key] = value
  }

  if (JSON.stringify(query) !== JSON.stringify(route.query)) {
    router.replace({ path: route.path, query })
  }
}, { flush: 'post' })

// SEARCH BUTTON
const searchProperties = () => {
  listingsSection.value?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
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
    const saved = JSON.parse(
      localStorage.getItem('havenly-favourites') || '[]'
    )
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : []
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

  try {
    localStorage.setItem('havenly-favourites', JSON.stringify(favourites.value))
  } catch {
    // Keep the current page usable if browser storage is disabled.
  }
}
</script>


<template>
  <main class="properties-page">

    <!-- PAGE HERO -->
    <section class="properties-hero">

      <div class="properties-hero-content">

        <span>{{ pageContent.heroEyebrow }}</span>

        <h1>{{ pageContent.heroTitle }}</h1>

        <p>{{ pageContent.heroDescription }}</p>

      </div>

    </section>


    <!-- PROPERTY SEARCH -->
    <section class="properties-search">

      <div class="search-container">

        <!-- LOCATION -->
        <div class="search-field">

          <label for="property-location">Location</label>

          <select id="property-location" v-model="selectedLocation">

            <option value="">All Locations</option>
            <option v-for="option in locationOptions" :key="option.value" :value="option.value">{{ option.label }}</option>

          </select>

        </div>


        <!-- PROPERTY TYPE -->
        <div class="search-field">

          <label for="property-type">Property Type</label>

          <select id="property-type" v-model="selectedType">

            <option value="">All Property Types</option>
            <option v-for="option in typeOptions" :key="option.value" :value="option.value">{{ option.label }}</option>

          </select>

        </div>


        <!-- LISTING TYPE -->
        <div class="search-field">

          <label for="property-listing-type">Listing Type</label>

          <select id="property-listing-type" v-model="selectedListing">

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

          <span>{{ pageContent.listingsEyebrow }}</span>

          <h2>{{ pageContent.listingsTitle }}</h2>

          <p aria-live="polite" aria-atomic="true">
            {{ filteredProperties.length }} {{ filteredProperties.length === 1 ? 'Property' : 'Properties' }} Found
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
              :to="propertyPath(property)"
              class="property-image-link"
            >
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
            </RouterLink>

            <!-- FAVOURITE BUTTON -->
            <button
              type="button"
              class="favourite-btn"
              :class="{ active: favourites.includes(property.id) }"
              @click="toggleFavourite(property.id)"
              :aria-label="
                `${favourites.includes(property.id) ? 'Remove' : 'Add'} ${property.name} ${favourites.includes(property.id) ? 'from' : 'to'} favourites`
              "
              :aria-pressed="favourites.includes(property.id)"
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
            :to="propertyPath(property)"
            class="property-info property-info-link"
          >

            <span class="property-location">
              {{ property.location }}
            </span>

            <h3>{{ property.name }}</h3>

            <div class="property-details">
              <template v-if="property.bedrooms || property.bathrooms">
                <span>{{ property.bedrooms }} Bedrooms</span>
                <span>{{ property.bathrooms }} Bathrooms</span>
              </template>
              <span v-else>{{ property.type }}</span>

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
