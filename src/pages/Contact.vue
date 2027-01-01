<script setup>
import { computed, onMounted, ref } from 'vue'
import { loadSiteContent, siteContent } from '../data/siteContent.js'
import { imageSrcSet, imageUrl } from '../utils/images.js'

const contact = computed(() => siteContent.value.contactPage)
const socialLinks = computed(() => contact.value.socialLinks.filter((item) => {
  try { return new URL(item.url).protocol === 'https:' } catch { return false }
}))
const phoneHref = computed(() => `tel:${contact.value.phone.replace(/[^+\d]/g, '')}`)
const emailHref = computed(() => `mailto:${contact.value.email}`)
const safeMapUrl = computed(() => {
  try { return new URL(contact.value.mapUrl).protocol === 'https:' ? contact.value.mapUrl : '' } catch { return '' }
})

onMounted(loadSiteContent)

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const submitted = ref(false)

const submitForm = () => {
  submitted.value = true

  form.value = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  }
}
</script>

<template>
  <main class="contact-page">

    <!-- CONTACT HERO -->
    <section class="contact-hero">
      <div class="contact-hero-content">
        <span>{{ contact.heroEyebrow }}</span>
        <h1>{{ contact.heroTitle }}</h1>
        <p>{{ contact.heroDescription }}</p>
      </div>
    </section>

    <!-- CONTACT SECTION -->
    <section class="contact-main">

      <!-- CONTACT INFORMATION -->
      <div class="contact-information">
        <span class="contact-label">{{ contact.informationEyebrow }}</span>
        <h2>{{ contact.informationTitle }}</h2>

        <p class="contact-intro">{{ contact.informationDescription }}</p>

        <div class="contact-info-list">

          <div class="contact-info-item">
            <div class="contact-info-icon" aria-hidden="true">✉</div>
            <div>
              <span>{{ contact.emailLabel }}</span>
              <a :href="emailHref">{{ contact.email }}</a>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-info-icon" aria-hidden="true">☎</div>
            <div>
              <span>{{ contact.phoneLabel }}</span>
              <a :href="phoneHref">{{ contact.phone }}</a>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-info-icon" aria-hidden="true">⌖</div>
            <div>
              <span>{{ contact.officeLabel }}</span>
              <p>{{ contact.officeAddress }}</p>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-info-icon" aria-hidden="true">◷</div>
            <div>
              <span>{{ contact.hoursLabel }}</span>
              <p v-for="hours in contact.businessHours" :key="hours">{{ hours }}</p>
            </div>
          </div>

        </div>

        <div v-if="socialLinks.length" class="contact-socials">
          <span>{{ contact.socialEyebrow }}</span>
          <div>
            <a v-for="social in socialLinks" :key="social.name" :href="social.url" :aria-label="social.name" target="_blank" rel="noopener noreferrer">
              {{ social.shortLabel }}
            </a>
          </div>
        </div>
      </div>

      <!-- CONTACT FORM -->
      <div class="contact-form-container">
        <div class="contact-form-heading">
          <span>{{ contact.formEyebrow }}</span>
          <h2>{{ contact.formTitle }}</h2>
          <p>{{ contact.formDescription }}</p>
        </div>

        <form class="contact-form" @submit.prevent="submitForm" @input="submitted = false">

          <div class="contact-form-row">
            <div class="form-group">
              <label for="contact-name">Full Name</label>
              <input
                id="contact-name"
                name="name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="Your full name"
                required
              >
            </div>

            <div class="form-group">
              <label for="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="Your email address"
                required
              >
            </div>
          </div>

          <div class="contact-form-row">
            <div class="form-group">
              <label for="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                name="phone"
                v-model="form.phone"
                type="tel"
                autocomplete="tel"
                placeholder="Your phone number"
              >
            </div>

            <div class="form-group">
              <label for="contact-subject">Subject</label>
              <select
                id="contact-subject"
                name="subject"
                v-model="form.subject"
                required
              >
                <option value="" disabled>Select a subject</option>
                <option v-for="subject in contact.formSubjects" :key="subject">{{ subject }}</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label for="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              v-model="form.message"
              rows="5"
              placeholder="Tell us how we can help..."
              required
            ></textarea>
          </div>

          <button type="submit" class="contact-submit-btn">
            Send Message <span>↗</span>
          </button>

          <p v-if="submitted" class="contact-success" role="status" aria-live="polite">
            {{ contact.formSuccessMessage }}
          </p>

        </form>
      </div>

    </section>

    <!-- OFFICE LOCATION -->
    <section class="contact-location">
      <div class="location-heading">
        <span class="contact-label">FIND US</span>
        <h2>{{ contact.mapHeading }}</h2>
        <p>{{ contact.mapDescription }}</p>
      </div>

      <div class="location-placeholder">
        <img
          v-if="contact.mapImage"
          class="location-background-image"
          :src="imageUrl(contact.mapImage, 1400, 700, 76)"
          :srcset="imageSrcSet(contact.mapImage, [700, 1000, 1400], 700, 76)"
          sizes="(max-width: 1200px) 90vw, 1200px"
          alt=""
          width="1400"
          height="700"
          loading="lazy"
          decoding="async"
        >
        <div class="location-placeholder-content">
          <span>⌖</span>
          <h3>HAVENLY</h3>
          <p>{{ contact.officeAddress }}</p>
          <a
            v-if="safeMapUrl"
            :href="safeMapUrl"
            target="_blank"
            rel="noopener noreferrer"
        >
            View on Google Maps ↗
          </a>
        </div>
      </div>
    </section>

    <!-- CONTACT CTA -->
    <section class="contact-cta">
      <span>{{ contact.ctaEyebrow }}</span>
      <h2>{{ contact.ctaTitle }}</h2>
      <p>{{ contact.ctaDescription }}</p>

      <RouterLink to="/properties" class="contact-cta-btn">
        {{ contact.ctaButtonLabel }} ↗
      </RouterLink>
    </section>

  </main>
</template>
