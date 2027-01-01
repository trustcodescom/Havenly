<template>
  <main class="property-not-found">
    <p class="not-found-code">404</p>
    <h1>We couldn't find that page.</h1>
    <p>The link may be out of date. You can browse our current properties or return home.</p>
    <div class="not-found-actions">
      <RouterLink to="/properties" class="search-btn">Explore Properties</RouterLink>
      <RouterLink to="/" class="not-found-home">Return Home</RouterLink>
    </div>
  </main>
</template>
