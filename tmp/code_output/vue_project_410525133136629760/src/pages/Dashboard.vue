<template>
  <div>
    <h2 class="page-title">📊 仪表盘</h2>
    <div class="stats-grid">
      <div class="stat-card"><span class="num">{{ store.users.length }}</span><p>用户总数</p></div>
      <div class="stat-card"><span class="num">{{ store.products.length }}</span><p>商品总数</p></div>
      <div class="stat-card"><span class="num">{{ store.orders.length }}</span><p>订单总数</p></div>
      <div class="stat-card"><span class="num">{{ paidOrders }}</span><p>已完成订单</p></div>
    </div>
    <div class="card"><h3>📌 最近订单</h3>
      <table><thead><tr><th>ID</th><th>用户</th><th>金额</th><th>状态</th></tr></thead>
        <tbody>
          <tr v-for="o in recentOrders" :key="o.id">
            <td>#{{ o.id }}</td><td>{{ o.user }}</td><td>¥{{ o.total }}</td>
            <td><span :class="'badge ' + o.status">{{ o.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import store from '@/store/index.js'
const paidOrders = computed(() => store.orders.filter(o => o.status === '已完成').length)
const recentOrders = computed(() => [...store.orders].slice(-3).reverse())
</script>
<style scoped>
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; margin-bottom: 24px; }
.stat-card { background: #fff; border-radius: 16px; padding: 20px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,.04); }
.stat-card .num { font-size: 2rem; font-weight: 700; color: #2563eb; }
.stat-card p { color: #64748b; margin-top: 4px; font-size: 0.9rem; }
.card { background: #fff; border-radius: 16px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,.04); }
.card h3 { margin-bottom: 16px; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #f1f4f9; font-size: 0.9rem; }
th { color: #64748b; font-weight: 500; }
.badge { padding: 2px 10px; border-radius: 12px; font-size: 0.8rem; }
.badge.已发货 { background: #dbeafe; color: #2563eb; }
.badge.待付款 { background: #fef9c3; color: #a16207; }
.badge.已完成 { background: #dcfce7; color: #16a34a; }
</style>
