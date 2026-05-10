// script.js — 极简交互：控制台问候 + 点击联系邮箱弹窗提醒
(function() {
  'use strict';

  // 1. 博客小彩蛋：控制台输出
  console.log('📖 欢迎来到「赋格·随笔」 — 小而美的原生博客。');

  // 2. 为 “联系邮箱” 添加点击反馈（符合单页交互）
  const emailLink = document.getElementById('email-link');
  if (emailLink) {
    emailLink.addEventListener('click', function(e) {
      e.preventDefault();  // 阻止跳转（占位链接）
      const email = 'hi@example.com';  // 占位邮箱
      // 弹窗简单友好
      alert('📬 你可以通过 ' + email + ' 联系我 (演示交互)');
      // 可选：在控制台留下线索
      console.log('📨 邮箱地址: ' + email);
    });
  }

  // 3. 给所有 “继续阅读” 链接添加温和提示（演示用，不干扰浏览）
  const readMoreLinks = document.querySelectorAll('.read-more');
  readMoreLinks.forEach(function(link) {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      // 简单反馈，不跳转，仅演示交互
      const articleTitle = this.closest('.card-text')?.querySelector('h2')?.textContent || '文章';
      alert('✨ 你点击了「' + articleTitle + '」\n(演示交互，未实际跳转)');
    });
  });

})();