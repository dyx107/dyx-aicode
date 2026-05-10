<template>
  <div>
    <section class="search-section">
      <div class="container">
        <h2>图书馆预约</h2>
        <div class="search-box">
          <input type="text" placeholder="搜索图书、作者、关键词..." v-model="keyword" @keyup.enter="search">
          <button @click="search">搜索</button>
        </div>
      </div>
    </section>

    <div class="container">
      <h3 class="section-title">📖 热门推荐</h3>
      <div class="book-grid">
        <div class="book-card" v-for="b in books" :key="b.title" @click="viewBook(b)">
          <img :src="b.img" :alt="b.title">
          <div class="info">
            <h3>{{ b.title }}</h3>
            <p class="author">{{ b.author }}</p>
            <span class="tag">{{ b.tag }}</span>
          </div>
        </div>
      </div>

      <h3 class="section-title">📢 最新动态</h3>
      <div class="notice-list">
        <div class="notice-item" v-for="n in notices" :key="n.date">
          <span class="date">{{ n.date }}</span>
          <span class="badge">{{ n.badge }}</span>
          <a href="#">{{ n.text }}</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const keyword = ref('')

const books = [
  { title: '百年孤独', author: '加西亚·马尔克斯', tag: '文学经典', img: 'https://picsum.photos/400/240?random=1' },
  { title: '设计中的设计', author: '原研哉', tag: '设计', img: 'https://picsum.photos/400/240?random=2' },
  { title: '挪威的森林', author: '村上春树', tag: '小说', img: 'https://picsum.photos/400/240?random=3' },
  { title: '人类简史', author: '尤瓦尔·赫拉利', tag: '历史', img: 'https://picsum.photos/400/240?random=4' }
]

const notices = [
  { date: '2025.03.20', badge: '新书', text: '本周新书上架，新增文学、历史类图书 200 册' },
  { date: '2025.03.15', badge: '活动', text: '「春日读书会」活动报名开启，期待你的参与' },
  { date: '2025.03.10', badge: '公告', text: '清明假期开放时间调整通知' }
]

function search() {
  if (!keyword.value.trim()) { alert('请输入搜索关键词'); return }
  alert('🔍 正在搜索与「' + keyword.value + '」相关的图书……')
}

function viewBook(b) {
  alert('📖 《' + b.title + '》—— 查看详情（演示交互）')
}
</script>

<style scoped>
.container { max-width: 1000px; margin: 0 auto; padding: 0 20px; }
.search-section { background: linear-gradient(135deg, #2c5f74, #1a3a4a); color: #fff; padding: 2.5rem 0; text-align: center; }
.search-section h2 { font-size: 1.6rem; margin-bottom: 1rem; }
.search-box { display: flex; max-width: 480px; margin: 0 auto; }
.search-box input { flex: 1; padding: 0.7rem 1rem; border: none; border-radius: 30px 0 0 30px; outline: none; font-size: 0.95rem; }
.search-box button { padding: 0.7rem 1.5rem; background: #f0c94b; color: #1a3a4a; border: none; border-radius: 0 30px 30px 0; font-weight: 600; cursor: pointer; }
.search-box button:hover { background: #e0b83a; }
.section-title { font-size: 1.4rem; margin: 2rem 0 1rem; color: #1a3a4a; display: flex; align-items: center; gap: 8px; }
.section-title::after { content: ''; flex: 1; height: 2px; background: #dce3ec; }
.book-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.2rem; margin-bottom: 2rem; }
.book-card { background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,.04); transition: transform .2s; cursor: pointer; }
.book-card:hover { transform: translateY(-4px); }
.book-card img { width: 100%; height: 160px; object-fit: cover; display: block; }
.book-card .info { padding: 1rem 1.2rem 1.2rem; }
.book-card h3 { font-size: 1rem; color: #1a3a4a; margin-bottom: 4px; }
.book-card .author { font-size: 0.8rem; color: #6f7f8c; }
.book-card .tag { display: inline-block; margin-top: 6px; font-size: 0.7rem; background: #eef2f7; color: #475569; padding: 2px 10px; border-radius: 12px; }
.notice-list { background: #fff; border-radius: 14px; padding: 1.2rem 1.5rem; box-shadow: 0 4px 12px rgba(0,0,0,.04); margin-bottom: 2rem; }
.notice-item { padding: 10px 0; border-bottom: 1px solid #f1f4f9; display: flex; gap: 12px; align-items: center; }
.notice-item:last-child { border-bottom: none; }
.notice-item .date { font-size: 0.8rem; color: #94a3b8; white-space: nowrap; }
.notice-item a { text-decoration: none; color: #1a3a4a; font-size: 0.9rem; }
.notice-item a:hover { color: #2c5f74; }
.badge { font-size: 0.7rem; background: #f0c94b; color: #1a3a4a; padding: 1px 10px; border-radius: 12px; font-weight: 600; }
@media (max-width: 600px) { .book-grid { grid-template-columns: repeat(2, 1fr); gap: 0.8rem; } }
</style>
