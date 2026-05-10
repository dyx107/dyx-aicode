<template>
  <div class="home">
    <!-- 搜索区 -->
    <div class="search-box">
      <input v-model="keyword" type="text" placeholder="搜索文章..." @input="handleSearch" />
      <span v-if="keyword" class="clear" @click="keyword=''">✕</span>
    </div>

    <!-- 分类标签 -->
    <div class="tags-section">
      <h3>分类标签</h3>
      <div class="tags-wrap">
        <router-link v-for="tag in allTags" :key="tag" :to="'/tag/'+tag" class="tag">
          {{ tag }}
        </router-link>
      </div>
    </div>

    <!-- 搜索结果 / 文章列表 -->
    <div v-if="keyword" class="result-info">搜索 "{{ keyword }}" 共 {{ filtered.length }} 条结果</div>

    <section class="post-list">
      <article v-for="post in displayedPosts" :key="post.id" class="card post-card">
        <div class="meta">
          <time>{{ post.date }}</time>
          <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
          <span v-if="post.hot" class="hot-badge">🔥 热门</span>
        </div>
        <h2><router-link :to="'/post/'+post.id">{{ post.title }}</router-link></h2>
        <p class="summary">{{ post.summary }}</p>
        <router-link :to="'/post/'+post.id" class="read-link">阅读全文 →</router-link>
      </article>
    </section>

    <!-- 热门推荐 -->
    <aside v-if="!keyword" class="hot-section">
      <h3>📌 热门推荐</h3>
      <div class="hot-list">
        <router-link v-for="post in hotPosts" :key="post.id" :to="'/post/'+post.id" class="hot-item">
          {{ post.title }}
        </router-link>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { posts, getAllTags, searchPosts } from '@/utils/data'

const keyword = ref('')
const allTags = getAllTags()

const filtered = computed(() => {
  if (!keyword.value.trim()) return posts
  return searchPosts(keyword.value.trim())
})

const displayedPosts = computed(() => filtered.value)

const hotPosts = computed(() => posts.filter(p => p.hot).slice(0, 4))

function handleSearch() {}
</script>

<style scoped>
.home { display: flex; flex-direction: column; gap: 28px; }

.search-box { position: relative; max-width: 480px; }
.search-box input {
  width: 100%; padding: 12px 18px; border: 1px solid #dde4ec;
  border-radius: 40px; font-size: 1rem; outline: none;
  background: #fff; transition: 0.2s;
}
.search-box input:focus { border-color: #5a8baa; box-shadow: 0 0 0 3px rgba(37,107,140,0.1); }
.clear {
  position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
  cursor: pointer; color: #899bab; font-size: 1.1rem;
}

.tags-section h3 { font-size: 0.95rem; margin-bottom: 8px; color: #3f5a72; }
.tags-wrap { display: flex; flex-wrap: wrap; gap: 6px; }

.result-info { color: #5f768a; font-size: 0.9rem; }

.post-list { display: flex; flex-direction: column; gap: 20px; }
.post-card { padding: 24px 26px; }
.meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 6px; font-size: 0.85rem; }
.meta time { color: #6f879c; }
.hot-badge { color: #d97706; font-size: 0.8rem; }
.post-card h2 { margin: 4px 0 8px; font-size: 1.3rem; }
.post-card h2 a { color: #142a3b; }
.post-card h2 a:hover { color: #256b8c; }
.summary { color: #3c5b72; font-size: 0.95rem; margin-bottom: 10px; }
.read-link { font-weight: 500; font-size: 0.9rem; }

.hot-section { background: #fff; border-radius: 16px; padding: 20px 24px; box-shadow: 0 2px 12px rgba(0,0,0,0.04); }
.hot-section h3 { font-size: 1rem; margin-bottom: 12px; }
.hot-list { display: flex; flex-direction: column; gap: 8px; }
.hot-item { padding: 6px 0; border-bottom: 1px solid #f0f3f7; font-size: 0.95rem; }
.hot-item:last-child { border: none; }
</style>
