<template>
  <footer class="footer">

    <div class="footer-container">

      <!-- BRAND -->
      <div class="footer-brand">
        <RouterLink to="/" class="footer-logo">
          HAVENLY<span>.</span>
        </RouterLink>

        <p>
          Discover exceptional properties and find
          a place that feels like home.
        </p>
      </div>

      <!-- QUICK LINKS -->
      <div class="footer-column">
        <h3>Quick Links</h3>

        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/properties">Properties</RouterLink>
        <RouterLink to="/about">About Us</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </div>

      <!-- PROPERTY LINKS -->
      <div class="footer-column">
        <h3>Explore</h3>

        <RouterLink to="/properties">Properties for Sale</RouterLink>
        <RouterLink to="/properties">Properties for Rent</RouterLink>
        <RouterLink to="/properties">Apartments</RouterLink>
        <RouterLink to="/properties">Luxury Homes</RouterLink>
      </div>

      <!-- CONTACT -->
      <div class="footer-column">
        <h3>Get in Touch</h3>

        <p>Lagos, Nigeria</p>
        <p>hello@havenly.com</p>
        <p>+234 800 000 0000</p>
      </div>

    </div>

    <!-- BOTTOM -->
    <div class="footer-bottom">
      <p>© 2026 Havenly. All rights reserved.</p>

      <p>Find a place to call home.</p>
    </div>

  </footer>
</template>