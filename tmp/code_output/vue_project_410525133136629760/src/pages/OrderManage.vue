<template>
  <div>
    <div class="header-bar"><h2 class="page-title">📋 订单管理</h2><button class="btn" @click="showForm = true">+ 新增订单</button></div>
    <div v-if="showForm" class="card form-card">
      <h3>{{ editingId ? '编辑订单' : '新增订单' }}</h3>
      <div class="form-row">
        <input v-model="form.user" placeholder="用户名" />
        <input v-model.number="form.total" type="number" placeholder="金额" />
      </div>
      <div class="form-row">
        <select v-model="form.status">
          <option disabled value="">状态</option><option>待付款</option><option>已发货</option><option>已完成</option>
        </select>
        <input v-model="form.date" type="date" />
      </div>
      <div class="form-actions">
        <button class="btn primary" @click="saveOrder">保存</button>
        <button class="btn gray" @click="cancelForm">取消</button>
      </div>
    </div>
    <div class="card"><table><thead><tr><th>订单号</th><th>用户</th><th>金额</th><th>状态</th><th>日期</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="o in store.orders" :key="o.id">
          <td>#{{ o.id }}</td><td>{{ o.user }}</td><td>¥{{ o.total }}</td>
          <td><span :class="'badge ' + o.status">{{ o.status }}</span></td><td>{{ o.date }}</td>
          <td class="actions">
            <button class="btn-sm" @click="editOrder(o)">编辑</button>
            <button class="btn-sm danger" @click="store.deleteOrder(o.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table></div>
  </div>
</template>
<script setup>
import { reactive, ref } from 'vue'
import store from '@/store/index.js'
const showForm = ref(false)
const editingId = ref(null)
const form = reactive({ user: '', total: 0, status: '', date: '' })
function saveOrder() {
  if (!form.user || !form.status) return alert('请填写完整信息')
  const data = { ...form }
  if (editingId.value) { store.updateOrder(editingId.value, data); editingId.value = null }
  else store.addOrder(data)
  cancelForm()
}
function editOrder(o) { editingId.value = o.id; Object.assign(form, { user: o.user, total: o.total, status: o.status, date: o.date }); showForm.value = true }
function cancelForm() { showForm.value = false; editingId.value = null; form.user = ''; form.total = 0; form.status = ''; form.date = '' }
</script>
<style scoped>
.header-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.btn { padding: 8px 20px; border: none; border-radius: 8px; cursor: pointer; font-size: 0.9rem; background: #2563eb; color: #fff; }
.btn.gray { background: #e2e8f0; color: #475569; }
.btn-sm { padding: 4px 12px; border: none; border-radius: 6px; cursor: pointer; font-size: 0.8rem; background: #e2e8f0; color: #475569; }
.btn-sm.danger { background: #fee2e2; color: #dc2626; }
.form-card { margin-bottom: 20px; padding: 20px; background: #fff; border-radius: 16px; box-shadow: 0 2px 8px rgba(0,0,0,.04); }
.form-row { display: flex; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
.form-row input, .form-row select { flex: 1; min-width: 140px; padding: 8px 12px; border: 1px solid #d1d9e6; border-radius: 8px; font-size: 0.9rem; }
.form-actions { display: flex; gap: 10px; margin-top: 12px; }
.actions { display: flex; gap: 6px; }
.card { background: #fff; border-radius: 16px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,.04); }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #f1f4f9; font-size: 0.9rem; }
th { color: #64748b; font-weight: 500; }
.badge { padding: 2px 10px; border-radius: 12px; font-size: 0.8rem; }
.badge.已发货 { background: #dbeafe; color: #2563eb; }
.badge.待付款 { background: #fef9c3; color: #a16207; }
.badge.已完成 { background: #dcfce7; color: #16a34a; }
</style>
