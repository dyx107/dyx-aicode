<template>
  <div class="about-page">
    <div class="about-hero">
      <img src="https://picsum.photos/id/177/200/200" alt="头像" class="avatar">
      <h1>林 一</h1>
      <p class="tagline">独立设计师 & 摄影师</p>
      <p class="bio">用视觉语言讲述故事，在像素与光影之间寻找温度。从业6年，服务过30+品牌客户。</p>
    </div>

    <div class="section">
      <h2 class="section-title">💼 工作经历</h2>
      <div class="timeline">
        <div v-for="item in experience" :key="item.year" class="timeline-item">
          <span class="year">{{ item.year }}</span>
          <div class="dot"></div>
          <div class="content">
            <h3>{{ item.role }}</h3>
            <p>{{ item.company }} · {{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">🛠️ 专业技能</h2>
      <div class="skills">
        <div v-for="skill in skills" :key="skill.name" class="skill">
          <div class="skill-info"><span>{{ skill.name }}</span><span>{{ skill.level }}%</span></div>
          <div class="skill-bar"><span :style="{ width: skill.level + '%' }"></span></div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">🏆 荣誉奖项</h2>
      <div class="awards-grid">
        <div v-for="award in awards" :key="award.title" class="award-card">
          <span class="award-icon">{{ award.icon }}</span>
          <h3>{{ award.title }}</h3>
          <p>{{ award.year }} · {{ award.org }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const experience = [
  { year: '2023-至今', role: '资深设计师', company: '云创科技', desc: '负责品牌视觉与产品设计' },
  { year: '2020-2023', role: 'UI/UX 设计师', company: '极光互动', desc: '主导多款App界面设计' },
  { year: '2019-2020', role: '初级设计师', company: '墨鱼设计', desc: '参与各类品牌与平面设计' }
]
const skills = [
  { name: 'Figma / XD', level: 95 },
  { name: '摄影后期', level: 90 },
  { name: '品牌设计', level: 85 },
  { name: 'C4D / Blender', level: 70 }
]
const awards = [
  { icon: '🥇', title: '红点设计奖', year: '2024', org: '德国红点设计大奖' },
  { icon: '🥈', title: 'iF 设计奖', year: '2023', org: 'iF国际论坛设计' },
  { icon: '🥉', title: '最美图书奖', year: '2022', org: '中国书籍设计展' }
]
</script>

<style scoped>
.about-page { animation: fade .3s ease; }
@keyframes fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.about-hero { text-align: center; padding: 2rem 0 3rem; }
.avatar { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 4px solid #eef0f4; margin-bottom: 1rem; }
.about-hero h1 { font-size: 2rem; color: #0f172a; }
.tagline { color: #6366f1; font-weight: 500; margin-top: .2rem; }
.bio { max-width: 480px; margin: .6rem auto 0; color: #475569; }

.section { margin-bottom: 2.8rem; }
.section-title { font-size: 1.3rem; color: #0f172a; margin-bottom: 1.2rem; display: flex; align-items: center; gap: .5rem; }

.timeline { position: relative; padding-left: 2rem; }
.timeline::before { content: ''; position: absolute; left: .6rem; top: 0; bottom: 0; width: 2px; background: #e2e6ec; }
.timeline-item { display: flex; align-items: flex-start; gap: 1rem; margin-bottom: 1.5rem; position: relative; }
.year { min-width: 80px; font-size: .85rem; color: #6366f1; font-weight: 600; }
.dot { width: 10px; height: 10px; border-radius: 50%; background: #6366f1; margin-top: .3rem; flex-shrink: 0; position: relative; left: -.3rem; }
.content h3 { font-size: 1rem; color: #0f172a; }
.content p { font-size: .85rem; color: #64748b; margin-top: .2rem; }

.skills { display: flex; flex-direction: column; gap: 1rem; }
.skill-info { display: flex; justify-content: space-between; font-size: .9rem; color: #334155; margin-bottom: .3rem; }
.skill-bar { height: 8px; background: #eef2f7; border-radius: 4px; overflow: hidden; }
.skill-bar span { display: block; height: 100%; background: linear-gradient(90deg, #6366f1, #a855f7); border-radius: 4px; }

.awards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; }
.award-card { background: #fff; padding: 1.2rem; border-radius: 16px; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,.04); }
.award-icon { font-size: 2rem; display: block; margin-bottom: .4rem; }
.award-card h3 { font-size: .95rem; color: #0f172a; }
.award-card p { font-size: .8rem; color: #64748b; margin-top: .2rem; }
</style>
