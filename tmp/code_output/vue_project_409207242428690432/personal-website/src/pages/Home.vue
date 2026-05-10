<template>
  <div class="home">
    <section class="hero">
      <img src="https://picsum.photos/200/200?random=portrait" alt="头像" class="avatar" />
      <h1>陈一鸣</h1>
      <p class="subtitle">全栈开发者 · 在技术与人文之间散步</p>
      <div class="social">
        <a href="#">GitHub</a>
        <a href="#">掘金</a>
        <a href="#">Twitter</a>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">🛠️ 技能</h2>
      <div class="skills-grid">
        <div v-for="s in skills" :key="s.name" class="skill-card">
          <span class="si">{{ s.icon }}</span>
          <h3>{{ s.name }}</h3>
          <div class="bar"><span :style="{ width: s.level + '%' }"></span></div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">📝 最新文章</h2>
      <article v-for="p in posts" :key="p.title" class="post-card">
        <h3>{{ p.title }}</h3>
        <time>{{ p.date }}</time>
        <p>{{ p.summary }}</p>
        <div class="tags"><span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span></div>
      </article>
    </section>
  </div>
</template>

<script setup>
const skills = [
  { name: 'Vue / React', icon: '⚛️', level: 90 },
  { name: 'Node.js', icon: '🖥️', level: 80 },
  { name: '移动端', icon: '📱', level: 85 },
  { name: 'UI/UX', icon: '🎨', level: 70 }
]
const posts = [
  { title: '在代码中寻找秩序', date: '2025.03.15', summary: '简洁是终极的复杂。当我们用最少的行数表达逻辑，代码便有了诗意。', tags: ['编程', '工程化'] },
  { title: '《设计的生态学》读书笔记', date: '2025.03.08', summary: '好的设计像空气，存在而不打扰。', tags: ['阅读', '设计'] },
  { title: '三年自由职业的得与失', date: '2025.02.20', summary: '三年前我离开公司，诚实地分享这三年里的收获与失去。', tags: ['职业', '思考'] }
]
</script>

<style scoped>
.home { animation: fade .3s ease; }
@keyframes fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.hero { text-align: center; padding: 2rem 0 2.5rem; }
.avatar { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 4px solid #e8ecf2; margin-bottom: 1rem; }
.hero h1 { font-size: 2rem; color: #0f172a; }
.subtitle { color: #475569; margin-top: 0.3rem; }
.social { margin-top: 1rem; display: flex; justify-content: center; gap: 1rem; }
.social a { color: #64748b; text-decoration: none; font-size: 0.9rem; transition: color .2s; }
.social a:hover { color: #3b82f6; }
.section { margin-bottom: 2.5rem; }
.section-title { font-size: 1.4rem; color: #1a365d; margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem; }
.skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; }
.skill-card { background: white; padding: 1.2rem; border-radius: 16px; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,.04); }
.si { font-size: 1.8rem; }
.skill-card h3 { font-size: 0.9rem; color: #1a365d; margin: 0.3rem 0 0.5rem; }
.bar { height: 6px; background: #e8edf5; border-radius: 4px; overflow: hidden; }
.bar span { display: block; height: 100%; background: #3b82f6; border-radius: 4px; }
.post-card { background: white; border-radius: 16px; padding: 1.2rem 1.5rem; margin-bottom: 1rem; box-shadow: 0 4px 12px rgba(0,0,0,.04); transition: transform .2s; }
.post-card:hover { transform: translateY(-2px); }
.post-card h3 { color: #0f172a; font-size: 1.1rem; }
.post-card time { display: block; font-size: 0.8rem; color: #94a3b8; margin: 0.2rem 0 0.4rem; }
.post-card p { color: #334155; font-size: 0.9rem; }
.tags { display: flex; gap: 0.5rem; margin-top: 0.6rem; flex-wrap: wrap; }
.tag { font-size: 0.75rem; background: #eef2f7; color: #475569; padding: 2px 12px; border-radius: 20px; }
@media (max-width: 600px) { .hero h1 { font-size: 1.6rem; } .skills-grid { grid-template-columns: repeat(2, 1fr); } }
</style>
