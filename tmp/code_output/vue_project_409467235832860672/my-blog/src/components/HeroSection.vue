<template>
  <section class="hero">
    <div class="hero-text">
      <h1 class="hero-title">🌲 林间小憩</h1>
      <p class="hero-subtitle">一个前端工程师的技术笔记与思考记录</p>
      <p class="hero-desc">
        专注 Vue / React 框架实践、前端工程化、性能优化与 CSS 技巧分享。
        每月更新，用心写好每一篇文章。
      </p>
      <div class="hero-actions">
        <span class="hero-badge">📅 持续更新 2 年</span>
        <span class="hero-badge">📄 共 32 篇文章</span>
      </div>
    </div>
    <div class="hero-image">
      <img src="https://picsum.photos/seed/forest/300/200" alt="林间小憩" loading="lazy" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  background: #fff;
  border: 1px solid #e2edf3;
  border-radius: 14px;
  padding: 0.4rem 0.5rem;
  margin-bottom: 0.5rem;
}

.hero-text {
  flex: 1;
}

.hero-title {
  font-size: 0.9rem;
  font-weight: 900;
  background: linear-gradient(135deg, #0a2533, #1b6b8a);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.08rem;
}

.hero-subtitle {
  font-size: 0.6rem;
  font-weight: 700;
  color: #1b6b8a;
  margin-bottom: 0.06rem;
}

.hero-desc {
  font-size: 0.5rem;
  color: #5d7d8f;
  line-height: 1.6;
  margin-bottom: 0.12rem;
}

.hero-actions {
  display: flex;
  gap: 0.1rem;
}

.hero-badge {
  display: inline-block;
  font-size: 0.44rem;
  font-weight: 600;
  color: #1b6b8a;
  background: #eef5f9;
  padding: 0.02rem 0.16rem;
  border-radius: 20px;
}

.hero-image {
  width: 1.6rem;
  flex-shrink: 0;
}

.hero-image img {
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
}

@media (max-width: 480px) {
  .hero {
    flex-direction: column;
    text-align: center;
  }
  .hero-actions {
    justify-content: center;
  }
  .hero-image {
    width: 100%;
    max-width: 1.8rem;
  }
}
</style>
