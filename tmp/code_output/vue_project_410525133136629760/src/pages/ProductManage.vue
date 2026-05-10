<template>
  <div>
    <div class="header-bar"><h2 class="page-title">📦 商品管理</h2><button class="btn" @click="showForm = true">+ 新增商品</button></div>
    <div v-if="showForm" class="card form-card">
      <h3>{{ editingId ? '编辑商品' : '新增商品' }}</h3>
      <div class="form-row">
        <input v-model="form.name" placeholder="商品名称" />
        <input v-model="form.category" placeholder="分类" />
      </div>
      <div class="form-row">
        <input v-model.number="form.price" type="number" placeholder="价格" />
        <input v-model.number="form.stock" type="number" placeholder="库存" />
      </div>
      <div class="form-actions">
        <button class="btn primary" @click="saveProduct">保存</button>
        <button class="btn gray" @click="cancelForm">取消</button>
      </div>
    </div>
    <div class="card"><table><thead><tr><th>ID</th><th>名称</th><th>分类</th><th>价格</th><th>库存</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="p in store.products" :key="p.id">
          <td>{{ p.id }}</td><td>{{ p.name }}</td><td>{{ p.category }}</td><td>¥{{ p.price }}</td><td>{{ p.stock }}</td>
          <td class="actions">
            <button class="btn-sm" @click="editProduct(p)">编辑</button>
            <button class="btn-sm danger" @click="store.deleteProduct(p.id)">删除</button>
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
const form = reactive({ name: '', category: '', price: 0, stock: 0 })
function saveProduct() {
  if (!form.name) return alert('请填写商品名称')
  const data = { ...form }
  if (editingId.value) { store.updateProduct(editingId.value, data); editingId.value = null }
  else store.addProduct(data)
  cancelForm()
}
function editProduct(p) { editingId.value = p.id; Object.assign(form, { name: p.name, category: p.category, price: p.price, stock: p.stock }); showForm.value = true }
function cancelForm() { showForm.value = false; editingId.value = null; form.name = ''; form.category = ''; form.price = 0; form.stock = 0 }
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
</style>
