// script.js —— 交互逻辑：移动端菜单切换 & 表单提交反馈

document.addEventListener('DOMContentLoaded', function () {
  // 获取元素
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const contactForm = document.getElementById('contactForm');

  // 1. 移动端菜单展开/关闭
  menuToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    mainNav.classList.toggle('show');
    // 更改按钮字符 (视觉反馈)
    menuToggle.textContent = mainNav.classList.contains('show') ? '✕' : '☰';
  });

  // 点击导航链接后自动关闭菜单 (增强移动体验)
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 768) {
        mainNav.classList.remove('show');
        menuToggle.textContent = '☰';
      }
      // 高亮当前激活的链接 (简单处理)
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // 页面滚动时，根据滚动位置更新导航激活状态 (可选平滑)
  function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('.section-block');
    let currentId = 'home';
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      // 当区块顶部接近视口顶部时激活
      if (rect.top <= 150) {
        currentId = section.getAttribute('id') || 'home';
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  // 滚动监听 (节流优化性能)
  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateActiveNavOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  // 2. 表单提交处理 (轻反馈，无后端)
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const name = formData.get('姓名') || this.querySelector('input[type="text"]').value.trim();
    // 简单反馈
    if (name) {
      alert(`✨ 感谢您的留言，${name}！我们将尽快与您联系。`);
    } else {
      alert('📬 消息已收到，我们会尽快回复！');
    }
    this.reset();  // 清空表单
  });

  // 额外: 点击文档空白处关闭移动菜单 (优雅)
  document.addEventListener('click', function (e) {
    if (window.innerWidth <= 768) {
      const isMenuOpen = mainNav.classList.contains('show');
      const target = e.target;
      if (isMenuOpen && !mainNav.contains(target) && target !== menuToggle) {
        mainNav.classList.remove('show');
        menuToggle.textContent = '☰';
      }
    }
  });

  // 窗口大小变化时，如果切换到桌面模式，确保菜单隐藏且显示完整导航
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      mainNav.classList.remove('show');
      menuToggle.textContent = '☰';
      // 桌面导航默认显示 (CSS控制)
    }
  });

  // 初始高亮首页
  const homeLink = document.querySelector('.nav-link[href="#home"]');
  if (homeLink) homeLink.classList.add('active');
});