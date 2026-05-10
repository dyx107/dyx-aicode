<template>
  <div class="about">
    <section class="section">
      <h2 class="section-title">🧑‍💻 关于我</h2>
      <div class="card">
        <p>你好！我是陈一鸣，一名全栈开发者，现居上海。大学毕业后从后端起步，逐渐向前端与全栈方向拓展，喜欢用技术解决真实问题。</p>
        <p>工作之余，我热衷于开源贡献、写技术博客，也喜欢摄影和徒步。我相信好的代码就像好的文章——清晰、简洁、有温度。</p>
        <p>目前就职于「云创科技」担任前端负责人，带领团队开发企业级 SaaS 产品。持续学习中，永远保持好奇心。</p>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">📬 联系我</h2>
      <div class="links">
        <a href="mailto:yiming@example.com">📧 yiming@example.com</a>
        <a href="https://github.com" target="_blank">🐙 GitHub</a>
        <a href="https://juejin.cn" target="_blank">📝 掘金</a>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">📂 精选作品</h2>
      <div class="works-grid">
        <div v-for="w in works" :key="w.title" class="work-card">
          <img :src="w.img" :alt="w.title" />
          <div class="info">
            <h3>{{ w.title }}</h3>
            <p>{{ w.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const works = [
  { title: '智慧零售管理平台', desc: '连锁品牌实时数据看板与库存系统', img: 'https://picsum.photos/400/240?random=w1' },
  { title: '城市天气小程序', desc: '微信小程序，日均活跃用户 2w+', img: 'https://picsum.photos/400/240?random=w2' },
  { title: '个人博客「林间小憩」', desc: '基于 Vue3 的极简博客系统', img: 'https://picsum.photos/400/240?random=w3' }
]
</script>

<style scoped>
.about { animation: fade .3s ease; }
@keyframes fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.section { margin-bottom: 2.5rem; }
.section-title { font-size: 1.4rem; color: #1a365d; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
.card { background: white; border-radius: 20px; padding: 1.5rem 1.8rem; box-shadow: 0 4px 12px rgba(0,0,0,.04); }
.card p { margin-bottom: 0.8rem; color: #2d4055; }
.card p:last-child { margin-bottom: 0; }
.links { display: flex; gap: 1rem; flex-wrap: wrap; }
.links a { text-decoration: none; color: #2c5282; font-weight: 500; padding: 0.5rem 1.2rem; border: 2px solid #dce3ec; border-radius: 30px; transition: all .2s; }
.links a:hover { background: #2c5282; color: white; border-color: #2c5282; }
.works-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.2rem; }
.work-card { background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 6px 16px rgba(0,0,0,.04); transition: transform .2s; }
.work-card:hover { transform: translateY(-4px); }
.work-card img { width: 100%; height: 160px; object-fit: cover; display: block; }
.work-card .info { padding: 1rem 1.2rem 1.2rem; }
.work-card h3 { font-size: 1rem; color: #1a365d; margin-bottom: 0.2rem; }
.work-card p { font-size: 0.85rem; color: #4a5a72; }
@media (max-width: 600px) { .links { flex-direction: column; align-items: flex-start; } .works-grid { grid-template-columns: 1fr; } }
</style>
