<template>
  <header class="navbar">
    <div class="navbar-brand">
      <span class="logo">⚡</span>
      <span class="brand-text">Admin Pro</span>
    </div>
    <div class="navbar-right">
      <span class="user-greeting">欢迎，管理员</span>
    </div>
  </header>
</template>

<style scoped>
.navbar { display: flex; align-items: center; justify-content: space-between; height: 56px; padding: 0 24px; background: #1a3a5c; color: white; flex-shrink: 0; }
.navbar-brand { display: flex; align-items: center; gap: 8px; }
.logo { font-size: 1.4rem; }
.brand-text { font-size: 1.1rem; font-weight: 600; }
.navbar-right { display: flex; align-items: center; gap: 12px; }
.user-greeting { font-size: 0.85rem; opacity: 0.85; }
</style>
