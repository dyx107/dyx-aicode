<template>
  <div class="about-page">
    <section class="about-card">
      <div class="about-avatar">
        <img src="https://picsum.photos/seed/avatar/120/120" alt="博主头像" loading="lazy" />
      </div>
      <h1 class="about-name">关于我</h1>
      <p class="about-desc">
        你好，我是一名前端工程师，目前就职于一家互联网公司，主要负责中后台系统的架构与开发。
        这个博客是我记录技术思考的地方，内容涵盖 Vue / React 框架实践、前端工程化、性能优化、
        CSS 技巧以及日常遇到的有趣问题。
      </p>
      <p class="about-desc">
        写博客的初衷很简单：把学到的东西用自己的语言讲清楚，如果能帮到其他人，那就更好了。
        希望我们能在这里共同成长。
      </p>
    </section>

    <section class="stats-card">
      <h3 class="stats-title">📊 站点数据</h3>
      <div class="stats-grid">
        <div class="stat-item"><span class="stat-num">32</span><span class="stat-label">文章</span></div>
        <div class="stat-item"><span class="stat-num">186</span><span class="stat-label">留言</span></div>
        <div class="stat-item"><span class="stat-num">8</span><span class="stat-label">标签</span></div>
        <div class="stat-item"><span class="stat-num">2</span><span class="stat-label">年</span></div>
      </div>
    </section>

    <section class="contact-card">
      <h3 class="contact-title">📬 联系我</h3>
      <p>如果你有任何问题或建议，欢迎通过以下方式与我交流：</p>
      <ul class="contact-list">
        <li>📧 邮箱：hello@example.com</li>
        <li>🐙 GitHub：github.com/example</li>
        <li>📱 公众号：林间小憩</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.about-card,
.stats-card,
.contact-card {
  background: #fff;
  border: 1px solid #e2edf3;
  border-radius: 14px;
  padding: 0.4rem 0.5rem;
}

.about-avatar {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 0.15rem;
}

.about-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-name {
  font-size: 0.85rem;
  font-weight: 900;
  text-align: center;
  color: #0a2533;
  margin-bottom: 0.12rem;
}

.about-desc {
  font-size: 0.55rem;
  line-height: 1.7;
  color: #3d6d85;
  margin-bottom: 0.08rem;
}

.stats-title,
.contact-title {
  font-size: 0.65rem;
  font-weight: 700;
  color: #0a2533;
  margin-bottom: 0.12rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.1rem;
}

.stat-item {
  text-align: center;
  background: #eef5f9;
  border-radius: 12px;
  padding: 0.12rem 0.05rem;
}

.stat-num {
  display: block;
  font-size: 0.8rem;
  font-weight: 900;
  color: #1b6b8a;
}

.stat-label {
  font-size: 0.48rem;
  color: #5d7d8f;
}

.contact-list {
  list-style: none;
  padding: 0;
}

.contact-list li {
  font-size: 0.52rem;
  color: #3d6d85;
  margin-bottom: 0.06rem;
  padding: 0.04rem 0;
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
