<script setup>
import { onMounted } from 'vue'
import { loadSiteContent } from '../data/siteContent.js'
import Hero from '../components/home/Hero.vue'
import FeaturedProperties from '../components/home/FeaturedProperties.vue'
import WhyChooseUs from '../components/home/WhyChooseUs.vue'
import Stats from '../components/home/Stats.vue'
import Testimonials from '../components/home/Testimonials.vue'
import CTA from '../components/home/CTA.vue'

onMounted(loadSiteContent)
</script>

<template>
  <main>
    <Hero />
    <FeaturedProperties />
    <WhyChooseUs />
    <Stats />
    <Testimonials />
    <CTA />
  </main>
</template>
