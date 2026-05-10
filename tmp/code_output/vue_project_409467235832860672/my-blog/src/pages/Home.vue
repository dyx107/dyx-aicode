<template>
  <div class="home-page">
    <HeroSection />
    <FeaturedPosts />
    <div class="home-bottom">
      <TagCloud />
      <RecentComments />
    </div>
  </div>
</template>

<script setup>
import HeroSection from '@/components/HeroSection.vue'
import FeaturedPosts from '@/components/FeaturedPosts.vue'
import TagCloud from '@/components/TagCloud.vue'
import RecentComments from '@/components/RecentComments.vue'
</script>

<style scoped>
.home-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.2rem;
}

@media (max-width: 480px) {
  .home-bottom {
    grid-template-columns: 1fr;
  }
}
</style>
