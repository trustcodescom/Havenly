<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const menuOpen = ref(false)
const headerHidden = ref(false)

let lastScrollY = 0

const closeMenu = () => {
  menuOpen.value = false
}

const handleScroll = () => {
  const currentScrollY = window.scrollY

  // Always show header at the top
  if (currentScrollY <= 50) {
    headerHidden.value = false
    lastScrollY = currentScrollY
    return
  }

  // Scrolling down: hide header
  if (currentScrollY > lastScrollY) {
    headerHidden.value = true
  }

  // Scrolling up: show header
  else if (currentScrollY < lastScrollY) {
    headerHidden.value = false
  }

  lastScrollY = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="header">
    <div class="header-container">

      <!-- LOGO -->
      <RouterLink
        to="/"
        class="logo"
        @click="closeMenu"
      >
        HAVENLY<span>.</span>
      </RouterLink>


      <!-- NAVIGATION -->
      <nav :class="['nav', { 'nav-open': menuOpen }]">

        <RouterLink
          to="/"
          @click="closeMenu"
        >
          Home
        </RouterLink>

        <RouterLink
          to="/properties"
          @click="closeMenu"
        >
          Properties
        </RouterLink>

        <RouterLink
          to="/about"
          @click="closeMenu"
        >
          About
        </RouterLink>

        <RouterLink
          to="/contact"
          @click="closeMenu"
        >
          Contact
        </RouterLink>

      </nav>


      <!-- HEADER ACTIONS -->
      <div class="header-actions">

        <RouterLink
          to="/favourites"
          class="favourites-link"
        >
          Favourites
        </RouterLink>

        <RouterLink
          to="/contact"
          class="contact-btn"
        >
          Get in Touch
        </RouterLink>

      </div>


      <!-- MOBILE MENU BUTTON -->
      <button
        class="menu-toggle"
        @click="menuOpen = !menuOpen"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </div>
  </header>
</template>