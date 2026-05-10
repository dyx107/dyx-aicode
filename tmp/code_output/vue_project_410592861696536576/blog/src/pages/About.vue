<template>
  <div class="about card">
    <div class="avatar">
      <img src="https://picsum.photos/seed/avatar/120/120" alt="头像" />
    </div>
    <h1>关于我</h1>
    <p class="bio">
      一名热爱技术与写作的前端开发者，现居杭州。喜欢研究交互设计，也爱在周末写写字、拍拍照。
    </p>
    <p>这个博客是我的数字花园，记录技术笔记、阅读感悟和生活碎片。</p>

    <div class="info-grid">
      <div class="info-item">
        <span class="label">📮 邮箱</span>
        <span>hello@linjian.com</span>
      </div>
      <div class="info-item">
        <span class="label">🐦 Twitter</span>
        <span>@linjian_dev</span>
      </div>
      <div class="info-item">
        <span class="label">💻 GitHub</span>
        <span>github.com/linjian</span>
      </div>
    </div>

    <h3>📋 技能</h3>
    <div class="skills">
      <span class="tag">Vue3</span>
      <span class="tag">React</span>
      <span class="tag">TypeScript</span>
      <span class="tag">Node.js</span>
      <span class="tag">CSS</span>
      <span class="tag">日语 N2</span>
    </div>

    <h3>📖 我的书单 (2025)</h3>
    <ul class="book-list">
      <li>《设计的生态学》— 后藤武</li>
      <li>《写作这回事》— 斯蒂芬·金</li>
      <li>《代码大全》— 麦康奈尔</li>
    </ul>
  </div>
</template>

<style scoped>
.about { max-width: 640px; margin: 0 auto; padding: 36px; }
.avatar { text-align: center; margin-bottom: 16px; }
.avatar img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; }
.about h1 { text-align: center; font-size: 1.5rem; margin-bottom: 10px; }
.bio { color: #2c4a62; margin-bottom: 10px; }
.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 20px 0; }
.info-item { background: #f4f8fc; padding: 12px 16px; border-radius: 12px; font-size: 0.9rem; }
.info-item .label { display: block; font-weight: 600; color: #1a3a5c; margin-bottom: 2px; }
.about h3 { margin: 24px 0 10px; font-size: 1.05rem; }
.skills { display: flex; flex-wrap: wrap; gap: 6px; }
.book-list li { margin-left: 20px; padding: 4px 0; color: #2c4a62; }
@media (max-width: 500px) {
  .about { padding: 24px 18px; }
  .info-grid { grid-template-columns: 1fr; }
}
</style>
