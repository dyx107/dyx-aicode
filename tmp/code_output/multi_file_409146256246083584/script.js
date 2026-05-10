// 动漫网站交互 · 探索按钮 + 卡片点击反馈 (轻量)
document.addEventListener('DOMContentLoaded', () => {
  // 1. 探索按钮 —— 展示动漫预告
  const exploreBtn = document.querySelector('.explore-btn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('🎬 即将进入新番推荐 · 请稍候… (预览交互)');
    });
  }

  // 2. 动漫卡片点击 —— 沉浸提示 (不打扰浏览)
  const cards = document.querySelectorAll('.anime-card');
  cards.forEach((card) => {
    card.addEventListener('click', function(e) {
      // 忽略内部图片点击冒泡 (但保留整体点击)
      const title = this.querySelector('h3')?.innerText || '未知番剧';
      console.log(`✨ 你点击了「${title}」 — 次元连接中……`);
      
      // 微视觉反馈：卡片闪烁 (稍纵即逝)
      this.style.transition = 'background 0.1s';
      this.style.background = '#272d48';
      setTimeout(() => {
        this.style.background = '';
      }, 150);
    });
  });

  // 控制台欢迎 (二次元风格)
  console.log('🌸 动漫万象 · 每一帧都是梦境');
});