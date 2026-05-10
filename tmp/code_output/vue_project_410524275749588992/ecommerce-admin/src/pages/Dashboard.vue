<template>
  <div class="dashboard">
    <div class="stats-grid">
      <div v-for="card in cards" :key="card.label" class="stat-card" :style="{ borderLeftColor: card.color }">
        <span class="stat-icon">{{ card.icon }}</span>
        <div>
          <p class="stat-label">{{ card.label }}</p>
          <p class="stat-value">{{ card.value }}</p>
        </div>
      </div>
    </div>
    <div class="recent-section">
      <h3>📋 最新订单</h3>
      <table class="table">
        <thead><tr><th>订单号</th><th>用户</th><th>商品</th><th>金额</th><th>状态</th></tr></thead>
        <tbody>
          <tr v-for="order in state.orders.slice(-3).reverse()" :key="order.id">
            <td>#{{ order.id }}</td>
            <td>{{ order.userName }}</td>
            <td>{{ order.productName }}</td>
            <td>¥{{ order.total }}</td>
            <td><span class="status" :class="order.status">{{ order.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from '@/store/index.js'
const { state, stats } = useStore()

const cards = computed(() => [
  { icon: '👥', label: '用户总数', value: stats.value.userCount, color: '#3b82f6' },
  { icon: '📦', label: '商品总数', value: stats.value.productCount, color: '#10b981' },
  { icon: '📋', label: '订单总数', value: stats.value.orderCount, color: '#f59e0b' },
  { icon: '💰', label: '总收入', value: '¥' + stats.value.totalRevenue.toLocaleString(), color: '#8b5cf6' }
])
</script>

<style scoped>
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; margin-bottom: 32px; }
.stat-card {
  background: #fff; border-radius: 16px; padding: 20px 24px;
  border-left: 4px solid; box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  display: flex; align-items: center; gap: 16px;
}
.stat-icon { font-size: 2rem; }
.stat-label { font-size: 0.85rem; color: #64748b; }
.stat-value { font-size: 1.6rem; font-weight: 700; color: #1e293b; }
.recent-section { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
.recent-section h3 { margin-bottom: 16px; font-size: 1.1rem; }
.table { width: 100%; border-collapse: collapse; }
.table th, .table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
.table th { color: #64748b; font-weight: 500; }
.status { padding: 2px 12px; border-radius: 20px; font-size: 0.8rem; }
.处理中 { background: #fef3c7; color: #d97706; }
.已发货 { background: #dbeafe; color: #2563eb; }
.已完成 { background: #d1fae5; color: #059669; }
</style>
