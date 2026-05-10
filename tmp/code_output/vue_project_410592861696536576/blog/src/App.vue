<template>
  <div class="app-wrapper">
    <header class="site-header">
      <div class="header-inner container">
        <router-link to="/" class="logo">🌲 林间小憩</router-link>
        <nav class="nav-links">
          <router-link to="/">首页</router-link>
          <router-link to="/about">关于</router-link>
        </nav>
      </div>
    </header>
    <main class="main-content container">
      <router-view />
    </main>
    <footer class="site-footer">
      <p>© 2025 林间小憩 · 用文字留下刻度</p>
    </footer>
  </div>
</template>

<style scoped>
.app-wrapper { display: flex; flex-direction: column; min-height: 100vh; }
.site-header {
  background: #fff; border-bottom: 1px solid #eaeef2;
  position: sticky; top: 0; z-index: 100; backdrop-filter: blur(6px);
}
.header-inner {
  display: flex; justify-content: space-between; align-items: center;
  height: 60px;
}
.logo { font-size: 1.3rem; font-weight: 700; color: #1a3a5c; text-decoration: none; }
.nav-links a {
  margin-left: 24px; text-decoration: none; color: #3f5a72;
  font-weight: 500; font-size: 0.95rem;
}
.nav-links a:hover, .nav-links a.router-link-exact-active { color: #1a3a5c; }
.main-content { flex: 1; padding: 32px 0 48px; }
.site-footer {
  text-align: center; padding: 20px; color: #6a7f92;
  border-top: 1px solid #eaeef2; font-size: 0.9rem;
}
</style>
