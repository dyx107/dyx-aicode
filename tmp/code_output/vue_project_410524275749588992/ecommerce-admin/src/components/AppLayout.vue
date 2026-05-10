<template>
  <div class="layout">
    <aside class="sidebar">
      <h2 class="logo">📦 电商管理</h2>
      <nav>
        <router-link v-for="item in menu" :key="item.path" :to="item.path" class="nav-item">
          <span>{{ item.icon }}</span> {{ item.label }}
        </router-link>
      </nav>
    </aside>
    <div class="main-area">
      <header class="topbar">
        <h3>{{ currentTitle }}</h3>
        <span class="user-badge">管理员</span>
      </header>
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menu = [
  { path: '/', label: '仪表盘', icon: '📊' },
  { path: '/users', label: '用户管理', icon: '👥' },
  { path: '/products', label: '商品管理', icon: '📦' },
  { path: '/orders', label: '订单管理', icon: '📋' }
]
const pageTitle = { Dashboard: '仪表盘', Users: '用户管理', Products: '商品管理', Orders: '订单管理' }
const currentTitle = computed(() => pageTitle[route.name] || '电商管理系统')
</script>

<style scoped>
.layout { display: flex; min-height: 100vh; }
.sidebar {
  width: 220px; background: #1e293b; color: #fff;
  padding: 24px 0; display: flex; flex-direction: column;
}
.logo { font-size: 1.2rem; padding: 0 20px 24px; border-bottom: 1px solid #334155; margin-bottom: 16px; }
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 20px; color: #cbd5e1; text-decoration: none;
  font-size: 0.95rem; transition: all 0.2s;
}
.nav-item:hover, .nav-item.router-link-active { background: #334155; color: #fff; }
.main-area { flex: 1; display: flex; flex-direction: column; }
.topbar {
  background: #fff; padding: 16px 28px; display: flex;
  justify-content: space-between; align-items: center;
  border-bottom: 1px solid #e2e8f0;
}
.topbar h3 { font-size: 1.2rem; color: #1e293b; }
.user-badge {
  background: #dbeafe; color: #1d4ed8; padding: 4px 16px;
  border-radius: 20px; font-size: 0.85rem; font-weight: 500;
}
.content { padding: 28px; flex: 1; }
@media (max-width: 768px) {
  .sidebar { width: 60px; }
  .sidebar .logo, .nav-item span:not(:first-child) { display: none; }
  .nav-item { justify-content: center; padding: 12px; }
}
</style>
