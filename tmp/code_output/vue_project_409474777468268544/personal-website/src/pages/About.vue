<template>
  <div class="about">
    <section class="section">
      <h2 class="section-title">🧑‍💻 关于我</h2>
      <div class="about-card">
        <p>你好！我是林一，一名全栈开发者，现居杭州。大学毕业后从后端起步，逐渐向前端与全栈方向拓展，喜欢用技术解决真实问题。</p>
        <p>工作之余，我热衷于开源贡献、写技术博客，也喜欢摄影和徒步。我相信好的代码就像好的文章——清晰、简洁、有温度。</p>
        <p>目前在一家 SaaS 公司担任前端负责人，带领团队开发企业级产品。持续学习中，永远保持好奇心。</p>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">📬 联系我</h2>
      <div class="contact-links">
        <a href="mailto:linyi@example.com">📧 linyi@example.com</a>
        <a href="https://github.com" target="_blank">🐙 GitHub</a>
        <a href="https://juejin.cn" target="_blank">📝 掘金</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about { animation: fadeIn 0.3s ease; }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.section { margin-bottom: 2.5rem; }
.section-title {
  font-size: 1.4rem; color: #0b1e33;
  margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;
}
.about-card {
  background: white; border-radius: 20px;
  padding: 1.5rem 1.8rem; box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}
.about-card p { margin-bottom: 0.8rem; color: #2c4058; }
.about-card p:last-child { margin-bottom: 0; }
.contact-links {
  display: flex; gap: 1rem; flex-wrap: wrap;
}
.contact-links a {
  text-decoration: none; color: #2c5282; font-weight: 500;
  padding: 0.5rem 1.2rem; border: 2px solid #dce3ec;
  border-radius: 30px; transition: all 0.2s;
}
.contact-links a:hover {
  background: #2c5282; color: white; border-color: #2c5282;
}
@media (max-width: 600px) {
  .contact-links { flex-direction: column; align-items: flex-start; }
}
</style>
