<template>
  <section class="cta-section">

    <img
      class="cta-image"
      src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600"
      alt="Beautiful modern luxury home"
    />

    <div class="cta-overlay"></div>

    <div class="cta-content">

      <span>YOUR NEXT CHAPTER BEGINS HERE</span>

      <h2>
        Ready to Find Your
        <br />
        Perfect Place?
      </h2>

      <p>
        Whether you're looking to buy, rent, or explore,
        we're here to help you find a place that feels like home.
      </p>

      <div class="cta-actions">
        <RouterLink to="/properties" class="cta-primary">
          Explore Properties
        </RouterLink>

        <RouterLink to="/contact" class="cta-secondary">
          Contact Us
        </RouterLink>
      </div>

    </div>

  </section>
</template>