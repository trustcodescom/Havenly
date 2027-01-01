<script setup>
import { onMounted, ref } from 'vue'
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'
import { checkDraftPreview } from './services/sanity.js'

const draftPreviewActive = ref(false)

onMounted(async () => {
  draftPreviewActive.value = await checkDraftPreview()
})
</script>

<template>
  <aside v-if="draftPreviewActive" class="draft-preview-banner" role="status">
    <span>Private draft preview. Changes are not published.</span>
    <a href="/api/sanity-preview/disable">Exit preview</a>
  </aside>
  <Header />

  <RouterView />

  <Footer />
</template>

<style scoped>
.draft-preview-banner {
  align-items: center;
  background: #18251f;
  color: #fff;
  display: flex;
  font-size: 0.875rem;
  gap: 1rem;
  justify-content: center;
  padding: 0.65rem 1rem;
}

.draft-preview-banner a {
  color: #d5e7b2;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

@media (max-width: 520px) {
  .draft-preview-banner {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.2rem;
  }
}
</style>
