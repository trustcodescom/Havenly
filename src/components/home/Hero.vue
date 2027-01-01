<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { propertyRecords, loadPropertyRecords } from '../../data/propertyRepository.js'
import { siteContent } from '../../data/siteContent.js'
import { imageUrl } from '../../utils/images.js'
import { propertyLocationOptions, propertyTypeOptions } from '../../utils/propertyFilters.js'

const router = useRouter()
const video = ref(null)
const location = ref('')
const propertyType = ref('')
const listingType = ref('')
let motionPreference
const home = computed(() => siteContent.value.homePage)
const locationOptions = computed(() => propertyLocationOptions(propertyRecords.value))
const typeOptions = computed(() => propertyTypeOptions(propertyRecords.value))

const syncVideoMotion = () => {
  if (!video.value) return
  if (motionPreference?.matches) {
    video.value.pause()
    return
  }

  video.value.play().catch(() => {})
}

const searchProperties = () => {
  const query = Object.fromEntries(
    Object.entries({ location: location.value, type: propertyType.value, listing: listingType.value })
      .filter(([, value]) => value),
  )
  router.push({ path: '/properties', query })
}

onMounted(() => {
  loadPropertyRecords()
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncVideoMotion()
  motionPreference.addEventListener('change', syncVideoMotion)
})

onUnmounted(() => {
  motionPreference?.removeEventListener('change', syncVideoMotion)
})
</script>

<template>
  <section class="hero">
    <video
      ref="video"
      class="hero-video"
      muted
      loop
      playsinline
      preload="metadata"
      :poster="imageUrl(home.heroPoster, 1280, 720, 78) || '/assets/images/hero-poster.webp'"
      width="1280"
      height="720"
      aria-hidden="true"
    >
      <source media="(max-width: 767px)" src="/assets/videos/hero-video-mobile.webm" type="video/webm">
      <source media="(max-width: 767px)" src="/assets/videos/hero-video-mobile.mp4" type="video/mp4">
      <source src="/assets/videos/hero-video.webm" type="video/webm">
      <source src="/assets/videos/hero-video.mp4" type="video/mp4">
    </video>
    <div class="hero-overlay"></div>

    <div class="hero-content">
      <span class="hero-label">{{ home.heroEyebrow }}</span>

      <h1>
        {{ home.heroTitleFirstLine }}
        <br>
        {{ home.heroTitleSecondLine }} <span>{{ home.heroTitleAccent }}</span>
      </h1>

      <p>
        {{ home.heroDescription }}
      </p>

      <form class="hero-search" @submit.prevent="searchProperties">
        <div class="search-field">
          <label for="hero-location">Location</label>
          <select id="hero-location" v-model="location">
            <option value="">All Locations</option>
            <option v-for="option in locationOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
          </select>
        </div>

        <div class="search-field">
          <label for="hero-property-type">Property Type</label>
          <select id="hero-property-type" v-model="propertyType">
            <option value="">All Properties</option>
            <option v-for="option in typeOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
          </select>
        </div>

        <div class="search-field">
          <label for="hero-listing-type">Listing Type</label>
          <select id="hero-listing-type" v-model="listingType">
            <option value="">Buy or Rent</option>
            <option value="buy">Buy</option>
            <option value="rent">Rent</option>
          </select>
        </div>

        <button type="submit" class="search-btn">Search Properties</button>
      </form>
    </div>
  </section>
</template>
