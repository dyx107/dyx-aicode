<template>
  <div class="app-layout">
    <!-- 顶部导航栏 -->
    <NavBar />
    <div class="app-body">
      <!-- 左侧边栏 -->
      <SideBar />
      <!-- 主内容区：路由视图 -->
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue'
import SideBar from '@/components/SideBar.vue'
</script>

<style>
/* 全局样式重置 */
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background: #f8fafc; color: #1e293b; line-height: 1.6; }
a { text-decoration: none; color: inherit; }

/* 整体布局：顶部导航 + 侧边栏 + 主内容 */
.app-layout { display: flex; flex-direction: column; min-height: 100vh; }
.app-body { display: flex; flex: 1; }
.main-content { flex: 1; padding: 32px 24px; overflow-x: auto; }

/* 响应式：小屏幕时侧边栏变为横向 */
@media (max-width: 768px) {
  .app-body { flex-direction: column; }
  .main-content { padding: 20px 12px; }
}
</style>
