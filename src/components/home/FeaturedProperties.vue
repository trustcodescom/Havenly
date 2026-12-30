<script setup>
const properties = [
  {
    id: 1,
    name: 'Modern Luxury Villa',
    location: 'Lekki Phase 1, Lagos',
    price: '₦185,000,000',
    bedrooms: 5,
    bathrooms: 4,
    type: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
  },
  {
    id: 2,
    name: 'Contemporary Apartment',
    location: 'Victoria Island, Lagos',
    price: '₦8,500,000/year',
    bedrooms: 3,
    bathrooms: 3,
    type: 'For Rent',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
  },
  {
    id: 3,
    name: 'Elegant Family Home',
    location: 'Maitama, Abuja',
    price: '₦250,000,000',
    bedrooms: 6,
    bathrooms: 5,
    type: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800'
  }
]
</script>

<template>
  <section class="featured-properties">

    <div class="section-heading">
      <span>DISCOVER YOUR NEXT HOME</span>

      <h2>Featured Properties</h2>

      <p>
        Explore a selection of exceptional properties
        chosen to match your lifestyle.
      </p>
    </div>

    <div class="property-grid">

      <article
        v-for="property in properties"
        :key="property.id"
        class="property-card"
      >

        <div class="property-image">
          <img :src="property.image" :alt="property.name">

          <span class="property-type">
            {{ property.type }}
          </span>
        </div>

        <div class="property-info">

          <span class="property-location">
            {{ property.location }}
          </span>

          <h3>{{ property.name }}</h3>

          <div class="property-details">
            <span>{{ property.bedrooms }} Bedrooms</span>
            <span>{{ property.bathrooms }} Bathrooms</span>
          </div>

          <div class="property-bottom">
            <strong>{{ property.price }}</strong>
          </div>

        </div>

      </article>

    </div>

  </section>
</template>