<template>
  <div class="tag-page">
    <h2>分类：{{ tag }}</h2>
    <p class="count">共 {{ posts.length }} 篇文章</p>
    <div class="post-list">
      <article v-for="post in posts" :key="post.id" class="card post-card">
        <div class="meta">
          <time>{{ post.date }}</time>
          <span v-for="t in post.tags" :key="t" class="tag">{{ t }}</span>
        </div>
        <h3><router-link :to="'/post/'+post.id">{{ post.title }}</router-link></h3>
        <p class="summary">{{ post.summary }}</p>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPostsByTag } from '@/utils/data'

const route = useRoute()
const tag = computed(() => route.params.tag)
const posts = computed(() => getPostsByTag(tag.value))
</script>

<style scoped>
.tag-page h2 { font-size: 1.5rem; margin-bottom: 4px; }
.count { color: #5f768a; font-size: 0.9rem; margin-bottom: 24px; }
.post-list { display: flex; flex-direction: column; gap: 16px; }
.post-card { padding: 20px 24px; }
.meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 0.85rem; margin-bottom: 4px; }
.meta time { color: #6f879c; }
.post-card h3 { margin: 6px 0 8px; font-size: 1.15rem; }
.post-card h3 a { color: #142a3b; }
.summary { color: #3c5b72; font-size: 0.92rem; }
</style>
