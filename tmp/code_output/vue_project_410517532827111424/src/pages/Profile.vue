<template>
  <div class="profile-page page container">
    <h1 class="page-title">个人中心</h1>
    <div v-if="!isLoggedIn" class="login-wrap">
      <div class="login-tabs">
        <button :class="['tab', { active: tab === 'login' }]" @click="tab = 'login'">登录</button>
        <button :class="['tab', { active: tab === 'register' }]" @click="tab = 'register'">注册</button>
      </div>
      <div class="login-form">
        <div class="form-group">
          <label>用户名</label>
          <input v-model="username" placeholder="输入用户名" @keyup.enter="handleLogin" />
        </div>
        <div v-if="tab === 'register'" class="form-group">
          <label>设置密码</label>
          <input v-model="password" type="password" placeholder="设置密码" @keyup.enter="handleLogin" />
        </div>
        <div v-else class="form-group">
          <label>密码</label>
          <input v-model="password" type="password" placeholder="密码（默认123456）" @keyup.enter="handleLogin" />
        </div>
        <button class="btn-primary btn-login" @click="handleLogin">{{ tab === 'login' ? '登录' : '注册' }}</button>
      </div>
    </div>
    <div v-else class="profile-content">
      <div class="user-card">
        <div class="avatar">{{ state.user.charAt(0).toUpperCase() }}</div>
        <div class="user-info">
          <h2>{{ state.user }}</h2>
          <p>积分：{{ state.points }}</p>
        </div>
      </div>
      <div class="profile-stats">
        <div class="stat-item">
          <span class="stat-num">{{ state.orders.length }}</span>
          <span>订单</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">{{ state.cart.length }}</span>
          <span>购物车</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">{{ state.myCoupons.length }}</span>
          <span>优惠券</span>
        </div>
      </div>
      <div class="profile-links">
        <router-link to="/orders" class="profile-link-item">📦 我的订单 <span>→</span></router-link>
        <router-link to="/cart" class="profile-link-item">🛒 购物车 <span>→</span></router-link>
        <router-link to="/coupons" class="profile-link-item">🎫 优惠券 <span>→</span></router-link>
      </div>
      <button class="btn-logout" @click="logout">退出登录</button>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import { useStore } from '@/composables/useStore'

const { state, isLoggedIn, login, register, logout: doLogout } = useStore()
const toast = inject('toast')

const tab = ref('login')
const username = ref('')
const password = ref('')

function handleLogin() {
  if (!username.value.trim()) {
    toast('请输入用户名')
    return
  }
  if (tab.value === 'login') {
    login(username.value.trim())
    toast('登录成功！')
  } else {
    register(username.value.trim())
    toast('注册成功！赠送100积分和新人券')
  }
  username.value = ''
  password.value = ''
}

function logout() {
  doLogout()
  toast('已退出')
}
</script>

<style scoped>
.page-title{font-size:22px;font-weight:700;margin:20px 0}
.login-wrap{max-width:380px;margin:0 auto;padding:20px 0}
.login-tabs{display:flex;gap:0;margin-bottom:20px;border-radius:10px;overflow:hidden;border:1px solid var(--border)}
.tab{flex:1;padding:12px;border:none;background:#fff;font-size:15px;font-weight:600;color:var(--text-light);transition:all .2s}
.tab.active{background:var(--primary);color:#fff}
.login-form{background:#fff;padding:24px;border-radius:10px;border:1px solid var(--border)}
.form-group{margin-bottom:16px}
.form-group label{display:block;font-size:13px;font-weight:600;color:var(--text-light);margin-bottom:4px}
.form-group input{width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:8px;font-size:14px;outline:none;transition:border .2s}
.form-group input:focus{border-color:var(--primary)}
.btn-primary{display:inline-block;padding:10px 24px;border-radius:8px;background:var(--primary);color:#fff;font-weight:600;border:none;font-size:14px;text-align:center;transition:background .2s}
.btn-primary:hover{background:var(--primary-dark)}
.btn-login{width:100%;padding:12px;font-size:15px}
.user-card{display:flex;align-items:center;gap:16px;padding:20px;background:#fff;border-radius:12px;border:1px solid var(--border);margin-bottom:16px}
.avatar{width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800}
.user-info h2{font-size:20px;font-weight:700}
.user-info p{font-size:13px;color:var(--text-light)}
.profile-stats{display:flex;gap:0;margin-bottom:16px;background:#fff;border-radius:12px;border:1px solid var(--border);overflow:hidden}
.stat-item{flex:1;text-align:center;padding:16px 8px;border-right:1px solid var(--bg);display:flex;flex-direction:column}
.stat-item:last-child{border-right:none}
.stat-num{font-size:22px;font-weight:800;color:var(--primary)}
.stat-item span:last-child{font-size:12px;color:var(--text-light)}
.profile-links{margin-bottom:16px}
.profile-link-item{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;background:#fff;border:1px solid var(--border);border-bottom:none;font-size:14px;font-weight:500;transition:background .2s}
.profile-link-item:first-child{border-radius:10px 10px 0 0}
.profile-link-item:last-child{border-radius:0 0 10px 10px;border-bottom:1px solid var(--border)}
.profile-link-item:hover{background:var(--bg)}
.profile-link-item span{color:var(--text-light)}
.btn-logout{width:100%;padding:12px;border-radius:10px;border:1px solid var(--border);background:#fff;color:var(--danger);font-size:14px;font-weight:600;transition:all .2s}
.btn-logout:hover{background:#fef2f2}
</style>
