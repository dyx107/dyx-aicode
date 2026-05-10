<template>
  <div class="page">
    <div class="page-header"><h3>订单列表</h3></div>
    <table class="table">
      <thead><tr><th>订单号</th><th>用户</th><th>商品</th><th>数量</th><th>金额</th><th>日期</th><th>状态</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="order in state.orders" :key="order.id">
          <td>#{{ order.id }}</td><td>{{ order.userName }}</td><td>{{ order.productName }}</td>
          <td>{{ order.quantity }}</td><td>¥{{ order.total }}</td><td>{{ order.date }}</td>
          <td><span class="status" :class="order.status">{{ order.status }}</span></td>
          <td class="actions">
            <button v-if="order.status !== '已完成'" class="btn-sm" @click="updateOrderStatus(order.id)" title="推进状态">⏭️</button>
            <button class="btn-sm" @click="deleteOrder(order.id)">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { useStore } from '@/store/index.js'
const { state, updateOrderStatus, deleteOrder } = useStore()
</script>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.page-header h3 { font-size: 1.2rem; }
.table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
.table th, .table td { text-align: left; padding: 12px 16px; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
.table th { background: #f8fafc; color: #64748b; font-weight: 500; }
.status { padding: 2px 12px; border-radius: 20px; font-size: 0.8rem; }
.处理中 { background: #fef3c7; color: #d97706; }
.已发货 { background: #dbeafe; color: #2563eb; }
.已完成 { background: #d1fae5; color: #059669; }
.actions { display: flex; gap: 6px; }
.btn-sm { padding: 4px 8px; border: none; background: none; cursor: pointer; font-size: 1rem; }
</style>
