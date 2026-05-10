<template>
<div class="home">
  <div class="search-wrap"><input v-model="keyword" placeholder="搜索文章..." @input="onSearch"></div>
  <div v-if="keyword" class="result-count">找到 {{ filtered.length }} 篇相关文章</div>
  <section v-if="!keyword">
    <h2 class="sec-title">🔥 热门推荐</h2>
    <div v-for="p in hotPosts" :key="p.id" class="card" @click="$router.push('/post/'+p.id)" style="cursor:pointer">
      <h3>{{ p.title }}</h3>
      <div class="meta"><span>{{ p.date }}</span><span>{{ p.category }}</span></div>
      <p>{{ p.summary }}</p>
      <div class="tags" style="margin-top:8px"><span class="tag" v-for="t in p.tags" :key="t">{{ t }}</span></div>
    </div>
    <h2 class="sec-title" style="margin-top:32px">📋 最新文章</h2>
  </section>
  <div v-for="p in filtered" :key="p.id" class="card" @click="$router.push('/post/'+p.id)" style="cursor:pointer">
    <h3>{{ p.title }}</h3>
    <div class="meta"><span>{{ p.date }}</span><span>{{ p.category }}</span></div>
    <p>{{ p.summary }}</p>
    <div class="tags" style="margin-top:8px"><span class="tag" v-for="t in p.tags" :key="t">{{ t }}</span></div>
  </div>
  <div v-if="filtered.length===0 && keyword" class="empty">没有找到匹配的文章 😅</div>
</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getPosts, getHotPosts, searchPosts } from '@/data.js'
const keyword = ref('')
const posts = ref(getPosts())
const hotPosts = ref(getHotPosts())
const filtered = computed(() => keyword.value ? searchPosts(keyword.value) : posts.value)
function onSearch() {}
</script>

<style scoped>
.home{animation:fade .3s}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.sec-title{font-size:1.3rem;color:#1a365d;margin-bottom:14px;display:flex;align-items:center;gap:8px}
.result-count{font-size:0.88rem;color:#64748b;margin-bottom:12px}
.empty{text-align:center;padding:40px;color:#94a3b8;font-size:1rem}
.tags{display:flex;flex-wrap:wrap;gap:4px}
</style>
