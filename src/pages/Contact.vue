<script setup>
import { ref } from 'vue'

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
        <span>GET IN TOUCH</span>
        <h1>Let's Start a Conversation.</h1>
        <p>
          Have questions about a property or need assistance?
          We're here to help you take the next step.
        </p>
      </div>
    </section>

    <!-- CONTACT SECTION -->
    <section class="contact-main">

      <!-- CONTACT INFORMATION -->
      <div class="contact-information">
        <span class="contact-label">CONTACT INFORMATION</span>
        <h2>We'd Love to Hear From You.</h2>

        <p class="contact-intro">
          Whether you're looking to buy, rent or simply learn more
          about our services, reach out to us.
        </p>

        <div class="contact-info-list">

          <div class="contact-info-item">
            <div class="contact-info-icon">✉</div>
            <div>
              <span>Email Address</span>
              <a href="mailto:hello@havenly.com">
                hello@havenly.com
              </a>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-info-icon">☎</div>
            <div>
              <span>Phone Number</span>
              <a href="tel:+2348012345678">
                +234 801 234 5678
              </a>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-info-icon">⌖</div>
            <div>
              <span>Office Location</span>
              <p>Victoria Island, Lagos, Nigeria</p>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-info-icon">◷</div>
            <div>
              <span>Working Hours</span>
              <p>Monday - Friday, 9:00 AM - 5:00 PM</p>
            </div>
          </div>

        </div>

        <div class="contact-socials">
          <span>FOLLOW US</span>
          <div>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="LinkedIn">IN</a>
          </div>
        </div>
      </div>

      <!-- CONTACT FORM -->
      <div class="contact-form-container">
        <div class="contact-form-heading">
          <span>LEAVE US A MESSAGE</span>
          <h2>Send an Enquiry</h2>
          <p>Fill in the form below and we'll get back to you.</p>
        </div>

        <form class="contact-form" @submit.prevent="submitForm">

          <div class="contact-form-row">
            <div class="form-group">
              <label for="contact-name">Full Name</label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                placeholder="Your full name"
                required
              >
            </div>

            <div class="form-group">
              <label for="contact-email">Email Address</label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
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
                v-model="form.phone"
                type="tel"
                placeholder="Your phone number"
              >
            </div>

            <div class="form-group">
              <label for="contact-subject">Subject</label>
              <select
                id="contact-subject"
                v-model="form.subject"
                required
              >
                <option value="" disabled>Select a subject</option>
                <option>Buying a Property</option>
                <option>Renting a Property</option>
                <option>Property Listing</option>
                <option>General Enquiry</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label for="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="5"
              placeholder="Tell us how we can help..."
              required
            ></textarea>
          </div>

          <button type="submit" class="contact-submit-btn">
            Send Message <span>↗</span>
          </button>

          <p v-if="submitted" class="contact-success">
            Thank you! Your message has been received in this demo.
          </p>

        </form>
      </div>

    </section>

    <!-- OFFICE LOCATION -->
    <section class="contact-location">
      <div class="location-heading">
        <span class="contact-label">FIND US</span>
        <h2>Our Office Location</h2>
        <p>Visit us in the heart of Lagos.</p>
      </div>

      <div class="location-placeholder">
        <div class="location-placeholder-content">
          <span>⌖</span>
          <h3>HAVENLY</h3>
          <p>Victoria Island, Lagos, Nigeria</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Victoria+Island+Lagos+Nigeria"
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
      <span>YOUR NEXT CHAPTER STARTS HERE</span>
      <h2>Ready to Find Your Place?</h2>
      <p>
        Explore our collection of properties and discover
        a space that feels like home.
      </p>

      <RouterLink to="/properties" class="contact-cta-btn">
        Explore Properties ↗
      </RouterLink>
    </section>

  </main>
</template>