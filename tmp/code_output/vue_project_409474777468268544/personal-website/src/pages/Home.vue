<template>
  <div class="home">
    <!-- 个人简介 -->
    <section class="hero">
      <img src="https://picsum.photos/180/180?random=avatar" alt="头像" class="avatar" />
      <h1>林一</h1>
      <p class="subtitle">全栈开发者 · 在技术与人文之间散步</p>
      <div class="social">
        <a href="#">GitHub</a>
        <a href="#">掘金</a>
        <a href="#">Twitter</a>
      </div>
    </section>

    <!-- 技能 -->
    <section class="section">
      <h2 class="section-title">🛠️ 技能</h2>
      <div class="skills-grid">
        <div v-for="skill in skills" :key="skill.name" class="skill-card">
          <span class="skill-icon">{{ skill.icon }}</span>
          <h3>{{ skill.name }}</h3>
          <div class="bar"><span :style="{ width: skill.level + '%' }"></span></div>
        </div>
      </div>
    </section>

    <!-- 作品 -->
    <section class="section">
      <h2 class="section-title">📂 精选作品</h2>
      <div class="works-grid">
        <div v-for="work in works" :key="work.title" class="work-card">
          <img :src="work.img" :alt="work.title" />
          <div class="info">
            <h3>{{ work.title }}</h3>
            <p>{{ work.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const skills = ref([
  { name: 'React / Vue', icon: '⚛️', level: 90 },
  { name: 'Node.js', icon: '🖥️', level: 82 },
  { name: '移动端开发', icon: '📱', level: 85 },
  { name: 'UI/UX 设计', icon: '🎨', level: 72 }
])

const works = ref([
  { title: '智慧零售平台', desc: '实时数据看板与库存管理系统', img: 'https://picsum.photos/400/240?random=w1' },
  { title: '天气小程序', desc: '微信小程序，日活用户 2w+', img: 'https://picsum.photos/400/240?random=w2' },
  { title: '个人博客系统', desc: '基于 Vue3 的极简博客', img: 'https://picsum.photos/400/240?random=w3' }
])
</script>

<style scoped>
.home { animation: fadeIn 0.3s ease; }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.hero { text-align: center; padding: 2rem 0 2.5rem; }
.avatar {
  width: 100px; height: 100px; border-radius: 50%;
  object-fit: cover; border: 4px solid #e4e9f0; margin-bottom: 1rem;
}
.hero h1 { font-size: 2rem; color: #0b1e33; }
.subtitle { color: #3f556c; margin-top: 0.3rem; }
.social {
  margin-top: 1rem; display: flex;
  justify-content: center; gap: 1rem;
}
.social a {
  color: #4a6a8a; text-decoration: none;
  font-size: 0.9rem; transition: color 0.2s;
}
.social a:hover { color: #2c5282; }
.section { margin-bottom: 2.5rem; }
.section-title {
  font-size: 1.4rem; color: #0b1e33;
  margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;
}
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}
.skill-card {
  background: white; padding: 1.2rem; border-radius: 16px;
  text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}
.skill-icon { font-size: 1.8rem; }
.skill-card h3 { font-size: 0.9rem; color: #0b1e33; margin: 0.3rem 0 0.5rem; }
.bar { height: 6px; background: #e0e6ef; border-radius: 4px; overflow: hidden; }
.bar span { display: block; height: 100%; background: #2c5282; border-radius: 4px; }
.works-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.2rem;
}
.work-card {
  background: white; border-radius: 20px; overflow: hidden;
  box-shadow: 0 6px 16px rgba(0,0,0,0.04); transition: transform 0.2s;
}
.work-card:hover { transform: translateY(-4px); }
.work-card img {
  width: 100%; height: 160px; object-fit: cover; display: block;
}
.work-card .info { padding: 1rem 1.2rem 1.2rem; }
.work-card h3 { font-size: 1rem; color: #0b1e33; margin-bottom: 0.2rem; }
.work-card p { font-size: 0.85rem; color: #3f556c; }
@media (max-width: 600px) {
  .hero h1 { font-size: 1.6rem; }
  .skills-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
