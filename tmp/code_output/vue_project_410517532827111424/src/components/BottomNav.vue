<template>
  <nav class="bottom-nav">
    <router-link to="/" class="bn-item" active-class="bn-active">
      <span class="bn-icon">🏠</span>
      <span class="bn-label">首页</span>
    </router-link>
    <router-link to="/cart" class="bn-item" active-class="bn-active">
      <span class="bn-icon">🛒</span>
      <span class="bn-label">购物车</span>
      <span v-if="cartCount > 0" class="bn-badge">{{ cartCount > 99 ? '99+' : cartCount }}</span>
    </router-link>
    <router-link to="/orders" class="bn-item" active-class="bn-active">
      <span class="bn-icon">📋</span>
      <span class="bn-label">订单</span>
    </router-link>
    <router-link to="/coupons" class="bn-item" active-class="bn-active">
      <span class="bn-icon">🎟️</span>
      <span class="bn-label">优惠券</span>
    </router-link>
    <router-link to="/profile" class="bn-item" active-class="bn-active">
      <span class="bn-icon">👤</span>
      <span class="bn-label">{{ isLoggedIn ? state.user : '我的' }}</span>
    </router-link>
  </nav>
</template>

<script setup>
import { useStore } from '@/composables/useStore'
const { state, cartCount, isLoggedIn } = useStore()
</script>

<style scoped>
.bottom-nav{position:fixed;bottom:0;left:0;right:0;z-index:100;background:#fff;border-top:1px solid var(--border);display:none;height:64px;padding:4px 0 env(safe-area-inset-bottom)}
@media(max-width:768px){.bottom-nav{display:flex;justify-content:space-around;align-items:center}}
.bn-item{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 12px;border-radius:8px;color:var(--text-light);font-size:11px;position:relative;transition:all .2s}
.bn-item.bn-active{color:var(--primary)}
.bn-icon{font-size:22px;line-height:1}
.bn-label{font-size:11px;font-weight:500}
.bn-badge{position:absolute;top:0;right:4px;background:var(--danger);color:#fff;font-size:10px;min-width:16px;height:16px;border-radius:8px;display:flex;align-items:center;justify-content:center;padding:0 3px}
</style>
