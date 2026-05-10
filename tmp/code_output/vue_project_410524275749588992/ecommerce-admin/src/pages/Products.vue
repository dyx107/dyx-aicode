<template>
  <div class="page">
    <div class="page-header"><h3>商品列表</h3><button class="btn" @click="showForm = true">+ 新增商品</button></div>
    <div v-if="showForm" class="modal">
      <div class="modal-content">
        <h4>{{ editing ? '编辑商品' : '新增商品' }}</h4>
        <form @submit.prevent="handleSubmit">
          <input v-model="form.name" placeholder="商品名称" required />
          <input type="number" v-model="form.price" placeholder="价格" required />
          <input type="number" v-model="form.stock" placeholder="库存" required />
          <input v-model="form.category" placeholder="分类" required />
          <div class="form-actions">
            <button type="submit" class="btn primary">{{ editing ? '保存' : '添加' }}</button>
            <button type="button" class="btn" @click="closeForm">取消</button>
          </div>
        </form>
      </div>
    </div>
    <table class="table">
      <thead><tr><th>ID</th><th>名称</th><th>价格</th><th>库存</th><th>分类</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="product in state.products" :key="product.id">
          <td>{{ product.id }}</td><td>{{ product.name }}</td><td>¥{{ product.price }}</td>
          <td>{{ product.stock }}</td><td>{{ product.category }}</td>
          <td class="actions">
            <button class="btn-sm" @click="editProduct(product)">✏️</button>
            <button class="btn-sm" @click="deleteProduct(product.id)">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from '@/store/index.js'
const { state, addProduct, updateProduct, deleteProduct } = useStore()

const showForm = ref(false)
const editing = ref(false)
const form = ref({ name: '', price: 0, stock: 0, category: '' })

function closeForm() { showForm.value = false; editing.value = false; form.value = { name: '', price: 0, stock: 0, category: '' } }
function editProduct(product) { editing.value = true; form.value = { ...product }; showForm.value = true }
function handleSubmit() {
  if (editing.value) { updateProduct(form.value.id, form.value) } else { addProduct({ ...form.value }) }
  closeForm()
}
</script>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.page-header h3 { font-size: 1.2rem; }
.btn { padding: 8px 20px; border: 1px solid #e2e8f0; border-radius: 8px; cursor: pointer; background: #fff; font-size: 0.9rem; }
.btn.primary { background: #3b82f6; color: #fff; border: none; }
.modal { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal-content { background: #fff; border-radius: 16px; padding: 28px; width: 400px; max-width: 90%; }
.modal-content h4 { margin-bottom: 16px; }
form { display: flex; flex-direction: column; gap: 12px; }
form input { padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.9rem; }
.form-actions { display: flex; gap: 10px; margin-top: 8px; }
.table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
.table th, .table td { text-align: left; padding: 12px 16px; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
.table th { background: #f8fafc; color: #64748b; font-weight: 500; }
.actions { display: flex; gap: 6px; }
.btn-sm { padding: 4px 8px; border: none; background: none; cursor: pointer; font-size: 1rem; }
</style>
