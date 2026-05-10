// 技术博客 · 轻量交互 (卡片点击反馈 + 侧边栏导航)
document.addEventListener('DOMContentLoaded', () => {
  // 文章卡片点击 —— 模拟阅读 (展示教程/架构)
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      if (e.target.closest('a')) return;
      const title = this.querySelector('h2')?.innerText || '内容';
      console.log(`📘 打开: ${title}`);
      this.style.transition = 'background 0.1s';
      this.style.background = '#f5f9ff';
      setTimeout(() => { this.style.background = ''; }, 150);
    });
  });

  // 侧边栏热门链接 —— 模拟导航
  const sideLinks = document.querySelectorAll('.side-card li a');
  sideLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const text = this.innerText.trim();
      alert(`📚 教程: ${text} (演示交互)`);
    });
  });

  // 主导航点击演示
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      console.log(`📍 导航: ${a.innerText}`);
    });
  });

  console.log('✅ TechBlog 加载完成');
});