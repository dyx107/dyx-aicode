<template>
  <div class="orders-page page container">
    <h1 class="page-title">我的订单</h1>
    <div v-if="!isLoggedIn" class="empty-state">
      <p>请先登录</p>
      <router-link to="/profile" class="btn-primary">去登录</router-link>
    </div>
    <div v-else-if="state.orders.length === 0" class="empty-state">
      <p>暂无订单</p>
      <router-link to="/" class="btn-primary">去购物</router-link>
    </div>
    <div v-else class="order-list">
      <div v-for="order in state.orders" :key="order.id" class="order-card">
        <div class="order-header">
          <span class="order-id">订单号：{{ order.id }}</span>
          <span :class="['order-status', order.status === '已完成' ? 'done' : '']">{{ order.status }}</span>
        </div>
        <div class="order-body">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <span class="oi-name">{{ item.name }}</span>
            <span class="oi-qty">×{{ item.qty }}</span>
            <span class="oi-price">¥{{ (item.price * item.qty).toFixed(0) }}</span>
          </div>
        </div>
        <div class="order-footer">
          <span class="order-time">{{ order.time }}</span>
          <span class="order-total">合计：<strong>¥{{ order.total.toFixed(0) }}</strong></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useStore } from '@/composables/useStore'

const { state, isLoggedIn } = useStore()
</script>

<style scoped>
.page-title{font-size:22px;font-weight:700;margin:20px 0}
.empty-state{text-align:center;padding:60px 0;color:var(--text-light)}
.empty-state p{margin-bottom:16px;font-size:16px}
.btn-primary{display:inline-block;padding:10px 24px;border-radius:8px;background:var(--primary);color:#fff;font-weight:600;border:none;font-size:14px;text-decoration:none;transition:background .2s}
.btn-primary:hover{background:var(--primary-dark)}
.order-list{display:flex;flex-direction:column;gap:12px}
.order-card{background:#fff;border-radius:10px;border:1px solid var(--border);padding:16px}
.order-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--bg)}
.order-id{font-size:13px;color:var(--text-light)}
.order-status{padding:3px 12px;border-radius:12px;font-size:12px;font-weight:600;background:var(--bg);color:var(--primary)}
.order-status.done{background:#d1fae5;color:var(--success)}
.order-body{margin-bottom:12px}
.order-item{display:flex;justify-content:space-between;align-items:center;padding:4px 0;font-size:14px;gap:8px}
.oi-name{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.oi-qty{color:var(--text-light);font-size:13px;width:40px;text-align:center}
.oi-price{width:60px;text-align:right;font-weight:600}
.order-footer{display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--bg);font-size:13px;color:var(--text-light)}
.order-total strong{font-size:16px;color:var(--text)}
</style>
