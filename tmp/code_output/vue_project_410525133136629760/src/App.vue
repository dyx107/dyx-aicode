<template>
  <div class="app-layout">
    <aside class="sidebar">
      <h2 class="logo">⚡ 电商管理</h2>
      <nav>
        <router-link v-for="item in navItems" :key="item.path" :to="item.path" class="nav-item">
          <span>{{ item.icon }}</span> {{ item.label }}
        </router-link>
      </nav>
    </aside>
    <main class="main-area">
      <router-view />
    </main>
  </div>
</template>

<script setup>
const navItems = [
  { path: '/dashboard', label: '仪表盘', icon: '📊' },
  { path: '/users', label: '用户管理', icon: '👤' },
  { path: '/products', label: '商品管理', icon: '📦' },
  { path: '/orders', label: '订单管理', icon: '📋' }
]
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; background: #f0f2f5; color: #1a2332; }
.app-layout { display: flex; min-height: 100vh; }
.sidebar { width: 220px; background: #1a2332; color: #fff; padding: 24px 0; flex-shrink: 0; }
.logo { font-size: 1.2rem; padding: 0 20px 24px; border-bottom: 1px solid #2a3446; margin-bottom: 16px; }
.nav-item { display: flex; align-items: center; gap: 10px; padding: 12px 20px; color: #a0aec0; text-decoration: none; transition: all 0.2s; }
.nav-item:hover, .nav-item.router-link-active { color: #fff; background: #2a3446; }
.main-area { flex: 1; padding: 28px; overflow-y: auto; }
</style>
