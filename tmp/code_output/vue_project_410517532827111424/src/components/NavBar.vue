<template>
  <header class="navbar">
    <div class="container">
      <router-link to="/" class="nav-logo">
        <span class="logo-icon">🛍️</span>
        <span class="logo-text">优品商城</span>
      </router-link>
      <div class="nav-search">
        <input v-model="keyword" placeholder="搜索商品..." class="search-input" @keyup.enter="handleSearch" />
        <button class="search-btn" @click="handleSearch">🔍</button>
      </div>
      <div class="nav-links">
        <router-link to="/orders" class="nav-link">我的订单</router-link>
        <router-link to="/coupons" class="nav-link">优惠券</router-link>
        <router-link to="/profile" class="nav-link nav-user">
          <span class="user-avatar">{{ isLoggedIn ? state.user.charAt(0) : '👤' }}</span>
          <span>{{ isLoggedIn ? state.user : '登录' }}</span>
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from '@/composables/useStore'

const { state, isLoggedIn } = useStore()
const router = useRouter()
const keyword = ref('')

function handleSearch() {
  if (keyword.value.trim()) {
    router.push('/')
  }
}
</script>

<style scoped>
.navbar{position:fixed;top:0;left:0;right:0;height:60px;background:#fff;z-index:100;box-shadow:0 1px 4px rgba(0,0,0,.06);display:flex;align-items:center}
.navbar .container{display:flex;align-items:center;gap:24px;width:100%}
.nav-logo{display:flex;align-items:center;gap:6px;flex-shrink:0}
.logo-icon{font-size:26px}
.logo-text{font-size:18px;font-weight:700;background:linear-gradient(135deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-search{flex:1;max-width:420px;display:flex;position:relative}
.search-input{width:100%;padding:10px 40px 10px 16px;border:2px solid var(--border);border-radius:24px;font-size:14px;outline:none;transition:border .2s}
.search-input:focus{border-color:var(--primary)}
.search-btn{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:none;background:none;font-size:18px;cursor:pointer;padding:4px}
.nav-links{display:flex;align-items:center;gap:6px;flex-shrink:0}
.nav-link{padding:8px 14px;border-radius:8px;font-size:14px;transition:all .2s;display:flex;align-items:center;gap:4px}
.nav-link:hover{background:var(--card)}
.nav-user{display:flex;align-items:center;gap:6px}
.user-avatar{width:28px;height:28px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600}
@media(max-width:768px){.nav-links .nav-link{display:none}.nav-user{display:flex!important}.nav-search{max-width:200px}}
@media(max-width:480px){.logo-text{display:none}.nav-search{max-width:140px}}
</style>
