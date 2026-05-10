// script.js · 极简交互：点击“继续阅读”展示预览提升 (不超过20行)
document.addEventListener('DOMContentLoaded', function () {
  const readLinks = document.querySelectorAll('.read-more');
  readLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();     // 阻止默认跳转 (演示用)
      const postTitle = this.closest('.post-card').querySelector('h2')?.innerText || '文章';
      alert(`📖 正在打开《${postTitle}》… (预览交互)`);
      // 实际博客可替换为真实链接跳转
    });
  });
  console.log('✍️ 个人博客已启动 · 轻量交互就绪');
});