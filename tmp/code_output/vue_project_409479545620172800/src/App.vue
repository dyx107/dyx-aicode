<template>
  <div class="page">
    <header class="hero">
      <img src="https://picsum.photos/120/120?random=me" alt="头像" class="avatar" />
      <h1>{{ name }}</h1>
      <p class="bio">{{ bio }}</p>
      <div class="social">
        <a v-for="s in social" :key="s.label" :href="s.url" target="_blank">{{ s.label }}</a>
      </div>
    </header>
    <main class="main">
      <section class="sec">
        <h2>🛠 技能</h2>
        <div class="tags">
          <span v-for="s in skills" :key="s">{{ s }}</span>
        </div>
      </section>
      <section class="sec">
        <h2>📂 作品</h2>
        <div class="grid">
          <div v-for="w in works" :key="w.title" class="card">
            <img :src="w.img" :alt="w.title" />
            <h3>{{ w.title }}</h3>
            <p>{{ w.desc }}</p>
          </div>
        </div>
      </section>
      <section class="sec contact">
        <h2>📬 联系</h2>
        <p>邮箱：<a :href="'mailto:' + email">{{ email }}</a></p>
        <p>微信：{{ wechat }}</p>
      </section>
    </main>
    <footer class="footer">
      <p>© 2025 {{ name }} · 保持好奇</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('林一')
const bio = ref('全栈开发者 · 在代码与文字之间散步')
const email = ref('linyi@example.com')
const wechat = ref('LinY_Dev')

const social = ref([
  { label: 'GitHub', url: 'https://github.com' },
  { label: '掘金', url: 'https://juejin.cn' },
  { label: '微博', url: 'https://weibo.com' }
])

const skills = ref([
  'Vue3', 'React', 'Node.js', 'TypeScript', 'TailwindCSS', 'MongoDB', 'Git', 'Figma'
])

const works = ref([
  { title: '智慧零售平台', desc: '数据看板与库存管理系统', img: 'https://picsum.photos/320/180?random=w1' },
  { title: '天气小程序', desc: '微信小程序，日活 2w+', img: 'https://picsum.photos/320/180?random=w2' },
  { title: '个人博客', desc: '基于 Vue3 的极简博客', img: 'https://picsum.photos/320/180?random=w3' }
])
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: system-ui, -apple-system, sans-serif; background: #f0f4f8; color: #1a2332; line-height: 1.6; }
.page { max-width: 780px; margin: 0 auto; padding: 0 20px; min-height: 100vh; display: flex; flex-direction: column; }

.hero { text-align: center; padding: 50px 0 36px; }
.avatar { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 4px solid #fff; box-shadow: 0 4px 20px rgba(0,0,0,0.08); margin-bottom: 14px; }
.hero h1 { font-size: 2rem; color: #0f172a; }
.bio { color: #475569; margin-top: 4px; font-size: 1.05rem; }
.social { margin-top: 16px; display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }
.social a { color: #3b82f6; text-decoration: none; font-weight: 500; font-size: 0.95rem; padding: 4px 14px; border: 2px solid #dce3ec; border-radius: 30px; transition: all .2s; }
.social a:hover { background: #3b82f6; color: #fff; border-color: #3b82f6; }

.main { flex: 1; padding-bottom: 40px; }
.sec { margin-bottom: 32px; }
.sec h2 { font-size: 1.3rem; color: #1a365d; margin-bottom: 14px; display: flex; align-items: center; gap: 6px; }

.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tags span { background: #fff; color: #2c5282; padding: 4px 16px; border-radius: 20px; font-size: 0.85rem; box-shadow: 0 2px 6px rgba(0,0,0,0.04); }

.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.card { background: #fff; border-radius: 18px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.04); transition: transform .2s; }
.card:hover { transform: translateY(-4px); }
.card img { width: 100%; height: 130px; object-fit: cover; display: block; }
.card h3 { font-size: 1rem; color: #1a365d; margin: 12px 14px 2px; }
.card p { font-size: 0.85rem; color: #4a5a72; margin: 0 14px 14px; }

.contact p { font-size: 0.95rem; color: #2d4055; margin-bottom: 6px; }
.contact a { color: #3b82f6; text-decoration: none; }
.contact a:hover { text-decoration: underline; }

.footer { text-align: center; padding: 20px 0; color: #94a3b8; font-size: 0.85rem; border-top: 1px solid #e8ecf2; }

@media (max-width: 600px) {
  .hero h1 { font-size: 1.6rem; }
  .grid { grid-template-columns: 1fr; }
}
</style>
