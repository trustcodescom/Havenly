<script setup>
const values = [
  {
    number: '01',
    title: 'Trust & Integrity',
    description: 'We believe every property decision should be built on honesty and transparency.'
  },
  {
    number: '02',
    title: 'Customer First',
    description: 'Your needs come first. We focus on helping you find the right property.'
  },
  {
    number: '03',
    title: 'Excellence',
    description: 'We are committed to delivering a quality property discovery experience.'
  },
  {
    number: '04',
    title: 'Innovation',
    description: 'We use modern technology to make discovering properties simpler.'
  }
]
</script>

<template>
  <main class="about-page">
    <section class="about-hero">
      <div class="about-hero-content">
        <span>ABOUT HAVENLY</span>

        <h1>
          A Better Way to Find
          <br>
          Where You Belong.
        </h1>

        <p>
          We're making property discovery simpler, more transparent
          and more accessible for everyone.
        </p>

        <RouterLink to="/properties" class="about-hero-btn">
          Explore Properties <span>↗</span>
        </RouterLink>
      </div>
    </section>

    <!-- OUR STORY -->
    <section class="about-story">
      <div class="about-story-image">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
          alt="Modern residential property"
        >
      </div>

      <div class="about-story-content">
        <span class="about-label">OUR STORY</span>

        <h2>
          More Than Just
          <span>Finding a Property.</span>
        </h2>

        <p>
          Finding the right property is one of life's most important
          decisions. At HAVENLY, we believe the process should feel
          exciting, straightforward and rewarding.
        </p>

        <p>
          We created a platform where people can discover properties,
          explore different locations and connect with property
          professionals in one convenient place.
        </p>

        <p>
          Whether you're searching for your first apartment, a family
          home or an investment opportunity, HAVENLY is designed to
          help you take the next step with confidence.
        </p>

        <RouterLink to="/properties" class="about-text-link">
          Discover our properties →
        </RouterLink>
      </div>
    </section>

    <!-- MISSION AND VISION -->
    <section class="about-purpose">
      <div class="purpose-heading">
        <span class="about-label">WHAT DRIVES US</span>
        <h2>Our Purpose</h2>
        <p>
          Everything we do is guided by a simple belief:
          finding a place to belong should be easier.
        </p>
      </div>

      <div class="purpose-grid">
        <article class="purpose-card">
          <div class="purpose-icon">◎</div>
          <span>OUR MISSION</span>
          <h3>Making Property Discovery Easier.</h3>
          <p>
            Our mission is to simplify property discovery by connecting
            people with spaces that match their needs and aspirations.
          </p>
        </article>

        <article class="purpose-card">
          <div class="purpose-icon">◇</div>
          <span>OUR VISION</span>
          <h3>Creating Better Ways to Find Home.</h3>
          <p>
            We envision a real estate experience where everyone can
            explore opportunities and make informed decisions.
          </p>
        </article>
      </div>
    </section>

    <!-- VALUES -->
    <section class="about-values">
      <div class="values-heading">
        <div>
          <span class="about-label">WHAT WE STAND FOR</span>
          <h2>The Values Behind HAVENLY</h2>
        </div>

        <p>
          Our values shape how we work, how we serve and how we
          create meaningful property experiences.
        </p>
      </div>

      <div class="values-grid">
        <article
          v-for="value in values"
          :key="value.number"
          class="value-card"
        >
          <span class="value-number">{{ value.number }}</span>
          <div class="value-line"></div>
          <h3>{{ value.title }}</h3>
          <p>{{ value.description }}</p>
        </article>
      </div>
    </section>

    <!-- CTA -->
    <section class="about-cta">
      <div class="about-cta-content">
        <span>YOUR NEXT CHAPTER STARTS HERE</span>

        <h2>
          Somewhere Out There,
          <br>
          There's a Place for You.
        </h2>

        <p>
          Explore our collection of properties and take the first
          step towards finding your perfect space.
        </p>

        <RouterLink to="/properties" class="about-cta-btn">
          Find Your Property ↗
        </RouterLink>
      </div>
    </section>
  </main>
</template>