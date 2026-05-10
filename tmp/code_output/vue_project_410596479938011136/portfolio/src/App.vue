<template>
  <div class="app">
    <nav class="navbar">
      <div class="nav-inner">
        <router-link to="/" class="logo">✦ 创作者空间</router-link>
        <div class="nav-links">
          <router-link to="/">作品</router-link>
          <router-link to="/about">关于</router-link>
          <router-link to="/contact">联系</router-link>
        </div>
        <button class="menu-btn" @click="menuOpen = !menuOpen">☰</button>
      </div>
      <div v-if="menuOpen" class="mobile-menu" @click="menuOpen = false">
        <router-link to="/">作品</router-link>
        <router-link to="/about">关于</router-link>
        <router-link to="/contact">联系</router-link>
      </div>
    </nav>
    <main class="main">
      <router-view />
    </main>
    <footer class="footer">
      <p>© 2025 创作者空间 · 用作品说话</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const menuOpen = ref(false)
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  background: #f8f9fb;
  color: #1a1a2e;
  line-height: 1.6;
}
.app { display: flex; flex-direction: column; min-height: 100vh; }
.main { flex: 1; max-width: 1200px; margin: 0 auto; padding: 2rem 1.5rem; width: 100%; }

.navbar {
  background: #fff;
  border-bottom: 1px solid #eef0f4;
  position: sticky;
  top: 0;
  z-index: 100;
}
.nav-inner {
  max-width: 1200px; margin: 0 auto; padding: 1rem 1.5rem;
  display: flex; justify-content: space-between; align-items: center;
}
.logo { font-size: 1.2rem; font-weight: 700; text-decoration: none; background: linear-gradient(135deg, #6366f1, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.nav-links { display: flex; gap: 2rem; }
.nav-links a { text-decoration: none; color: #475569; font-weight: 500; transition: color .2s; }
.nav-links a:hover, .nav-links a.router-link-active { color: #6366f1; }
.menu-btn { display: none; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #475569; }
.mobile-menu {
  display: none; flex-direction: column; padding: 1rem 1.5rem; gap: 1rem;
  border-top: 1px solid #eef0f4;
}
.mobile-menu a { text-decoration: none; color: #475569; font-weight: 500; }

.footer { text-align: center; padding: 2rem; color: #94a3b8; border-top: 1px solid #eef0f4; font-size: .9rem; background: #fff; }

@media (max-width: 640px) {
  .nav-links { display: none; }
  .menu-btn { display: block; }
  .mobile-menu { display: flex; }
}
</style>
