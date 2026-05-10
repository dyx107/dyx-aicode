<template>
  <nav class="tabbar">
    <router-link v-for="tab in tabs" :key="tab.path" :to="tab.path" class="tab-item" active-class="tab-active">
      <span class="tab-icon">{{ tab.icon }}</span>
      <span class="tab-label">{{ tab.label }}</span>
      <span v-if="tab.badge && cartCount" class="tab-badge">{{ cartCount > 99 ? '99+' : cartCount }}</span>
    </router-link>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from '@/composables/useStore'

const { state } = useStore()
const cartCount = computed(() => state.cart.reduce((s, i) => s + i.qty, 0))

const tabs = [
  { path: '/', icon: '🏠', label: '首页', badge: false },
  { path: '/coupons', icon: '🎟️', label: '优惠券', badge: false },
  { path: '/cart', icon: '🛒', label: '购物车', badge: true },
  { path: '/orders', icon: '📋', label: '订单', badge: false },
  { path: '/profile', icon: '👤', label: '我的', badge: false },
]
</script>

<style scoped>
.tabbar{position:fixed;bottom:0;left:0;right:0;height:64px;background:#fff;display:flex;z-index:100;border-top:1px solid var(--border);padding-bottom:env(safe-area-inset-bottom)}
.tab-item{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;position:relative;color:var(--text-light);transition:color .2s;font-size:12px}
.tab-item.tab-active{color:var(--primary)}
.tab-icon{font-size:22px}
.tab-badge{position:absolute;top:4px;right:50%;transform:translateX(16px);background:var(--danger);color:#fff;font-size:10px;padding:1px 5px;border-radius:10px;font-weight:600;min-width:16px;text-align:center}
@media(min-width:769px){.tabbar{display:none}}
</style>
