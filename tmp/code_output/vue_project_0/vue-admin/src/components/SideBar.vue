<template>
  <aside class="sidebar">
    <!-- 左侧边栏已完成 -->
    <div class="logo">Admin Pro</div>
    <nav class="nav">
      <router-link to="/" class="nav-item" exact-active-class="active">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </router-link>
      <router-link to="/dashboard" class="nav-item" active-class="active">
        <span class="nav-icon">📊</span>
        <span class="nav-text">数据展示</span>
      </router-link>
      <router-link to="/users" class="nav-item" active-class="active">
        <span class="nav-icon">👥</span>
        <span class="nav-text">用户管理</span>
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar { width: 200px; background: white; border-right: 1px solid #e2e8f0; display: flex; flex-direction: column; padding: 24px 0; flex-shrink: 0; }
.logo { font-size: 1.1rem; font-weight: 700; color: #2563eb; padding: 0 20px 24px; border-bottom: 1px solid #f1f5f9; margin-bottom: 16px; }
.nav { display: flex; flex-direction: column; gap: 4px; padding: 0 8px; }
.nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 8px; font-size: 0.88rem; color: #475569; transition: background 0.2s, color 0.2s; }
.nav-item:hover { background: #f1f5f9; }
.nav-item.active { background: #eff6ff; color: #2563eb; font-weight: 600; }
.nav-icon { font-size: 1.1rem; }
@media (max-width: 768px) {
  .sidebar { width: 100%; flex-direction: row; padding: 8px 12px; border-right: none; border-bottom: 1px solid #e2e8f0; overflow-x: auto; }
  .logo { display: none; }
  .nav { flex-direction: row; padding: 0; gap: 4px; }
  .nav-item { white-space: nowrap; padding: 8px 12px; font-size: 0.82rem; }
}
</style>
