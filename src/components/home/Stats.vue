<script setup>
import { computed } from 'vue'
import { siteContent } from '../../data/siteContent.js'

const stats = computed(() => siteContent.value.homePage.stats)
</script>

<template>
  <section class="stats-section">

    <div v-for="stat in stats" :key="stat.label" class="stat-item">
      <h2>{{ stat.value }}</h2>
      <p>{{ stat.label }}</p>
    </div>

  </section>
</template>
