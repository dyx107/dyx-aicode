<template>
<div class="about">
  <div class="card" style="padding:32px 36px">
    <h1 style="font-size:1.6rem;color:#0f172a;margin-bottom:16px;display:flex;align-items:center;gap:10px">🧑‍💻 关于我</h1>
    <img src="https://picsum.photos/120/120?random=avatar" style="width:80px;height:80px;border-radius:50%;object-fit:cover;float:right;margin:0 0 12px 16px;border:3px solid #e8ecf2">
    <p style="margin-bottom:10px;color:#2d4055">你好！我是陈一鸣，一名全栈开发者，现居上海。喜欢用技术解决真实问题，用文字记录思考。</p>
    <p style="margin-bottom:10px;color:#2d4055">工作之余热爱开源、摄影和徒步。我相信好的代码就像好的文章——清晰、简洁、有温度。</p>
    <p style="color:#2d4055">目前就职于「云创科技」担任前端负责人，持续学习中 🚀</p>
  </div>
  <div class="card" style="padding:24px 28px;margin-top:16px">
    <h3 style="font-size:1.1rem;color:#0f172a;margin-bottom:12px">📬 联系我</h3>
    <div style="display:flex;gap:14px;flex-wrap:wrap">
      <a href="mailto:yiming@example.com" class="btn" style="border:2px solid #e2e8f0;border-radius:30px;padding:6px 18px;font-size:0.88rem">📧 邮箱</a>
      <a href="https://github.com" target="_blank" class="btn" style="border:2px solid #e2e8f0;border-radius:30px;padding:6px 18px;font-size:0.88rem">🐙 GitHub</a>
      <a href="https://juejin.cn" target="_blank" class="btn" style="border:2px solid #e2e8f0;border-radius:30px;padding:6px 18px;font-size:0.88rem">📝 掘金</a>
    </div>
  </div>
  <div class="card" style="padding:24px 28px;margin-top:16px">
    <h3 style="font-size:1.1rem;color:#0f172a;margin-bottom:12px">📂 分类</h3>
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <span v-for="c in cats" :key="c" class="tag" style="font-size:0.85rem;padding:4px 16px">{{ c }}</span>
    </div>
  </div>
</div>
</template>

<script setup>
import { getCategories } from '@/data.js'
const cats = getCategories()
</script>

<style scoped>
.about{animation:fade .3s}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
</style>
