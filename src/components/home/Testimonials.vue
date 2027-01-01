<script setup>
import { computed } from 'vue'
import { siteContent } from '../../data/siteContent.js'
import { imageUrl } from '../../utils/images.js'

const content = computed(() => siteContent.value.homePage)
const testimonials = computed(() => siteContent.value.testimonials)
const initials = (name) => String(name || '').trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase()
</script>

<template>
  <section v-if="testimonials.length" class="testimonials-section" aria-labelledby="testimonials-title">
    <div class="testimonials-heading">
      <span>{{ content.testimonialsEyebrow }}</span>
      <h2 id="testimonials-title">{{ content.testimonialsTitle }}</h2>
      <p>{{ content.testimonialsDescription }}</p>
    </div>

    <div class="testimonials-grid">
      <article v-for="testimonial in testimonials" :key="testimonial._id" class="testimonial-card">
        <div v-if="testimonial.rating" class="testimonial-rating" :aria-label="`Rated ${testimonial.rating} out of 5`">
          <span v-for="star in 5" :key="star" :aria-hidden="true">{{ star <= testimonial.rating ? '★' : '☆' }}</span>
        </div>
        <blockquote>{{ testimonial.testimonialText }}</blockquote>
        <div class="testimonial-customer">
          <img
            v-if="testimonial.customerPhoto"
            :src="imageUrl(testimonial.customerPhoto, 96, 96)"
            :alt="testimonial.customerName"
            width="48"
            height="48"
            loading="lazy"
            decoding="async"
          >
          <span v-else class="testimonial-initials" aria-hidden="true">{{ initials(testimonial.customerName) }}</span>
          <strong>{{ testimonial.customerName }}</strong>
        </div>
      </article>
    </div>
  </section>
</template>
