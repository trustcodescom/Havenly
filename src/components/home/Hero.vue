<template>
  <section class="hero">

    <!-- Background Video -->
    <video
      class="hero-video"
      autoplay
      muted
      loop
      playsinline
    >
      <source src="/assets/videos/hero-video.mp4" type="video/mp4" />
    </video>

    <!-- Dark Overlay -->
    <div class="hero-overlay"></div>

    <!-- Hero Content -->
    <div class="hero-content">

      <span class="hero-label">YOUR NEXT CHAPTER STARTS HERE</span>

      <h1>
        Find a Place You'll
        <br />
        Love to Call <span>Home.</span>
      </h1>

      <p>
        Discover exceptional properties and explore spaces
        designed around the way you want to live.
      </p>

      <!-- Property Search -->
        <div class="hero-search">

        <div class="search-field">
            <label for="location">Location</label>
            <select id="location">
            <option value="">All Locations</option>
            <option value="lagos">Lagos</option>
            <option value="abuja">Abuja</option>
            <option value="port-harcourt">Port Harcourt</option>
            </select>
        </div>

        <div class="search-field">
            <label for="property-type">Property Type</label>
            <select id="property-type">
            <option value="">All Properties</option>
            <option value="apartment">Apartment</option>
            <option value="duplex">Duplex</option>
            <option value="detached">Detached House</option>
            <option value="land">Land</option>
            </select>
        </div>

        <div class="search-field">
            <label for="listing-type">Listing Type</label>
            <select id="listing-type">
            <option value="">Buy or Rent</option>
            <option value="buy">Buy</option>
            <option value="rent">Rent</option>
            </select>
        </div>

        <button type="button" class="search-btn">
            Search Properties
        </button>

        </div>
    </div>

  </section>
</template>