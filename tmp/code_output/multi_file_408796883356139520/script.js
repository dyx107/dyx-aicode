// script.js — 知味小馆 交互 (16行)
(function() {
  'use strict';

  // 获取按钮 (预约餐位)
  const bookBtn = document.getElementById('bookBtn');

  if (bookBtn) {
    // 点击弹出轻提示 (无阻塞，仅演示交互)
    bookBtn.addEventListener('click', function(e) {
      e.preventDefault();   // 避免页面跳转
      // 显示一个临时反馈
      const feedback = document.createElement('div');
      feedback.textContent = '📅 预约功能即将开放，敬请期待！';
      feedback.style.cssText = 'position:fixed; bottom:30px; left:50%; transform:translateX(-50%); background:#4f2f1a; color:#f5ede4; padding:12px 28px; border-radius:60px; font-size:1rem; box-shadow:0 8px 20px rgba(0,0,0,0.2); z-index:999; transition: opacity 0.3s;';
      document.body.appendChild(feedback);

      // 2.5秒后淡出移除
      setTimeout(() => {
        feedback.style.opacity = '0';
        setTimeout(() => feedback.remove(), 300);
      }, 2500);
    });
  }

})();