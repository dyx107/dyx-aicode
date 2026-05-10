<template>
  <div id="app-wrap">
    <header class="header">
      <div class="container header-inner">
        <router-link to="/" class="logo">优品商城</router-link>
        <nav class="nav">
          <router-link to="/" class="nav-link" active-class="active">首页</router-link>
          <router-link to="/flash-sale" class="nav-link" active-class="active">限时秒杀</router-link>
          <router-link to="/new-arrivals" class="nav-link" active-class="active">新品首发</router-link>
          <router-link to="/brands" class="nav-link" active-class="active">品牌馆</router-link>
          <router-link to="/profile" class="nav-link profile-link" active-class="active">
            {{ isLoggedIn ? state.user : '会员中心' }}
          </router-link>
        </nav>
        <button class="menu-toggle" @click="menuOpen = !menuOpen">☰</button>
      </div>
      <Transition name="slide">
        <div v-if="menuOpen" class="mobile-menu">
          <router-link to="/" class="mobile-link" @click="menuOpen = false">首页</router-link>
          <router-link to="/flash-sale" class="mobile-link" @click="menuOpen = false">限时秒杀</router-link>
          <router-link to="/new-arrivals" class="mobile-link" @click="menuOpen = false">新品首发</router-link>
          <router-link to="/brands" class="mobile-link" @click="menuOpen = false">品牌馆</router-link>
          <router-link to="/profile" class="mobile-link" @click="menuOpen = false">{{ isLoggedIn ? state.user : '会员中心' }}</router-link>
        </div>
      </Transition>
    </header>
    <main class="main">
      <router-view />
    </main>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="toastMsg" class="toast" :key="toastMsg">{{ toastMsg }}</div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, provide } from 'vue'
import { useStore } from '@/composables/useStore'

const { state, isLoggedIn, addToCart } = useStore()

const cartCount = computed(() => state.cart.reduce((s, i) => s + i.qty, 0))

const menuOpen = ref(false)

// Toast
const toastMsg = ref('')
let toastTimer = null

function showToast(msg) {
  toastMsg.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMsg.value = ''
  }, 2000)
}

provide('toast', showToast)
provide('addToCart', (product) => {
  addToCart(product.id)
  showToast('已加入购物车')
})
</script>

<style scoped>
.header{position:sticky;top:0;z-index:100;background:#fff;border-bottom:1px solid var(--border);box-shadow:0 1px 4px rgba(0,0,0,.04)}
.header-inner{display:flex;align-items:center;justify-content:space-between;height:56px}
.logo{font-size:20px;font-weight:800;background:linear-gradient(135deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.nav{display:flex;align-items:center;gap:4px}
.nav-link{position:relative;padding:6px 14px;font-size:14px;font-weight:500;color:var(--text-light);border-radius:8px;transition:all .2s}
.nav-link:hover{color:var(--primary);background:var(--bg)}
.nav-link.active{color:var(--primary);font-weight:600}
.profile-link{background:var(--bg);border-radius:20px;padding:6px 16px}
.badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--danger);color:#fff;font-size:11px;font-weight:700;margin-left:2px;vertical-align:top}
.menu-toggle{display:none;background:none;border:none;font-size:24px;cursor:pointer;padding:4px;color:var(--text)}
.mobile-menu{position:fixed;top:56px;left:0;right:0;background:#fff;border-bottom:1px solid var(--border);z-index:99;padding:8px 0;box-shadow:0 4px 12px rgba(0,0,0,.08)}
.mobile-link{display:block;padding:12px 20px;font-size:15px;font-weight:500;color:var(--text);border-bottom:1px solid var(--bg)}
.mobile-link:last-child{border-bottom:none}
.mobile-link:hover{background:var(--bg)}
.main{padding-bottom:32px}
.toast{position:fixed;bottom:32px;left:50%;transform:translateX(-50%);padding:12px 24px;background:var(--text);color:#fff;border-radius:12px;font-size:14px;font-weight:500;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,.15);pointer-events:none;white-space:nowrap}
.slide-enter-active,.slide-leave-active{transition:all .25s ease}
.slide-enter-from,.slide-leave-to{opacity:0;transform:translateY(-10px)}
@media(max-width:768px){.nav{display:none}.menu-toggle{display:block}}
@media(min-width:769px){.mobile-menu{display:none!important}}
</style>
