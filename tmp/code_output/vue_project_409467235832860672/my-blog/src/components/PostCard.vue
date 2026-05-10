<template>
  <article class="post-card">
    <img class="post-img" :src="imgSrc" :alt="title" loading="lazy" />
    <div class="post-body">
      <span class="post-tag">{{ tag }}</span>
      <h3 class="post-title">{{ title }}</h3>
      <p class="post-summary">{{ summary }}</p>
      <time class="post-date">{{ date }}</time>
    </div>
  </article>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  date: { type: String, required: true },
  tag: { type: String, required: true },
  imgSrc: { type: String, required: true }
})
</script>

<style scoped>
.post-card {
  background: #fff;
  border: 1px solid #e2edf3;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.15s, box-shadow 0.15s;
}

.post-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(10, 37, 51, 0.08);
}

.post-img {
  width: 100%;
  height: 0.9rem;
  object-fit: cover;
  display: block;
}

.post-body {
  padding: 0.15rem 0.2rem 0.2rem;
}

.post-tag {
  display: inline-block;
  font-size: 0.42rem;
  font-weight: 700;
  color: #1b6b8a;
  background: #eef5f9;
  padding: 0 0.12rem;
  border-radius: 6px;
  margin-bottom: 0.06rem;
}

.post-title {
  font-size: 0.6rem;
  font-weight: 800;
  color: #0a2533;
  margin-bottom: 0.04rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-summary {
  font-size: 0.48rem;
  color: #5d7d8f;
  line-height: 1.6;
  margin-bottom: 0.06rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-date {
  font-size: 0.42rem;
  color: #96aebb;
}
</style>
