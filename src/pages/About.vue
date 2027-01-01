<script setup>
import { computed, onMounted } from 'vue'
import { siteContent, loadSiteContent } from '../data/siteContent.js'
import { imageSrcSet, imageUrl } from '../utils/images.js'

const about = computed(() => siteContent.value.aboutPage)
onMounted(loadSiteContent)
</script>

<template>
  <main class="about-page">
    <section class="about-hero">
      <div class="about-hero-content">
        <span>{{ about.heroEyebrow }}</span>

        <h1>
          {{ about.heroTitleFirstLine }}
          <br>
          {{ about.heroTitleSecondLine }}
        </h1>

        <p>{{ about.heroDescription }}</p>

        <RouterLink to="/properties" class="about-hero-btn">
          {{ about.heroButtonLabel }} <span>↗</span>
        </RouterLink>
      </div>
    </section>

    <!-- OUR STORY -->
    <section class="about-story">
      <div class="about-story-image">
        <img
          :src="imageUrl(about.storyImage, 1200, 800)"
          :srcset="imageSrcSet(about.storyImage, [600, 900, 1200], 800)"
          sizes="(max-width: 700px) 90vw, 45vw"
          :alt="about.storyImageAlt"
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="about-story-content">
        <span class="about-label">{{ about.storyEyebrow }}</span>

        <h2>
          {{ about.storyTitle }}
          <span>{{ about.storyTitleAccent }}</span>
        </h2>

        <p v-for="(paragraph, index) in about.storyParagraphs" :key="index">{{ paragraph }}</p>

        <RouterLink to="/properties" class="about-text-link">
          {{ about.storyLinkLabel }} →
        </RouterLink>
      </div>
    </section>

    <!-- MISSION AND VISION -->
    <section class="about-purpose">
      <div class="purpose-heading">
        <span class="about-label">{{ about.purposeEyebrow }}</span>
        <h2>{{ about.purposeTitle }}</h2>
        <p>{{ about.purposeDescription }}</p>
      </div>

      <div class="purpose-grid">
        <article class="purpose-card">
          <div class="purpose-icon" aria-hidden="true">◎</div>
          <span>{{ about.missionEyebrow }}</span>
          <h3>{{ about.missionTitle }}</h3>
          <p>{{ about.missionDescription }}</p>
        </article>

        <article class="purpose-card">
          <div class="purpose-icon" aria-hidden="true">◇</div>
          <span>{{ about.visionEyebrow }}</span>
          <h3>{{ about.visionTitle }}</h3>
          <p>{{ about.visionDescription }}</p>
        </article>
      </div>
    </section>

    <!-- VALUES -->
    <section class="about-values">
      <div class="values-heading">
        <div>
          <span class="about-label">{{ about.valuesEyebrow }}</span>
          <h2>{{ about.valuesTitle }}</h2>
        </div>

        <p>{{ about.valuesDescription }}</p>
      </div>

      <div class="values-grid">
        <article
          v-for="value in about.values"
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

    <section v-if="about.teamMembers.length" class="about-team">
      <div class="team-heading">
        <span class="about-label">{{ about.teamEyebrow }}</span>
        <h2>{{ about.teamTitle }}</h2>
        <p v-if="about.teamDescription">{{ about.teamDescription }}</p>
      </div>
      <div class="team-grid">
        <article v-for="member in about.teamMembers" :key="member.name" class="team-card">
          <img
            v-if="member.photo"
            :src="imageUrl(member.photo, 480, 480)"
            :srcset="imageSrcSet(member.photo, [240, 360, 480], 480)"
            sizes="(max-width: 600px) 80vw, (max-width: 900px) 42vw, 25vw"
            :alt="member.name"
            width="480"
            height="480"
            loading="lazy"
            decoding="async"
          >
          <div class="team-card-copy">
            <h3>{{ member.name }}</h3>
            <span>{{ member.role }}</span>
            <p v-if="member.bio">{{ member.bio }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- CTA -->
    <section class="about-cta">
      <div class="about-cta-content">
        <span>{{ about.ctaEyebrow }}</span>

        <h2>
          {{ about.ctaTitleFirstLine }}
          <br>
          {{ about.ctaTitleSecondLine }}
        </h2>

        <p>{{ about.ctaDescription }}</p>

        <RouterLink to="/properties" class="about-cta-btn">
          {{ about.ctaButtonLabel }} ↗
        </RouterLink>
      </div>
    </section>
  </main>
</template>
