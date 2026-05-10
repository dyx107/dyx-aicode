<template>
  <div class="page">
    <div class="page-header"><h3>用户列表</h3><button class="btn" @click="showForm = true">+ 新增用户</button></div>
    <div v-if="showForm" class="modal">
      <div class="modal-content">
        <h4>{{ editing ? '编辑用户' : '新增用户' }}</h4>
        <form @submit.prevent="handleSubmit">
          <input v-model="form.name" placeholder="姓名" required />
          <input v-model="form.email" placeholder="邮箱" required />
          <select v-model="form.role"><option>管理员</option><option>编辑</option><option>普通用户</option></select>
          <select v-model="form.status"><option>启用</option><option>禁用</option></select>
          <div class="form-actions">
            <button type="submit" class="btn primary">{{ editing ? '保存' : '添加' }}</button>
            <button type="button" class="btn" @click="closeForm">取消</button>
          </div>
        </form>
      </div>
    </div>
    <table class="table">
      <thead><tr><th>ID</th><th>姓名</th><th>邮箱</th><th>角色</th><th>状态</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="user in state.users" :key="user.id">
          <td>{{ user.id }}</td><td>{{ user.name }}</td><td>{{ user.email }}</td>
          <td>{{ user.role }}</td>
          <td><span class="tag" :class="user.status === '启用' ? 'active' : 'inactive'">{{ user.status }}</span></td>
          <td class="actions">
            <button class="btn-sm" @click="editUser(user)">✏️</button>
            <button class="btn-sm" @click="deleteUser(user.id)">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from '@/store/index.js'
const { state, addUser, updateUser, deleteUser } = useStore()

const showForm = ref(false)
const editing = ref(false)
const form = ref({ name: '', email: '', role: '普通用户', status: '启用' })

function closeForm() { showForm.value = false; editing.value = false; form.value = { name: '', email: '', role: '普通用户', status: '启用' } }
function editUser(user) { editing.value = true; form.value = { ...user }; showForm.value = true }
function handleSubmit() {
  if (editing.value) { updateUser(form.value.id, form.value) } else { addUser({ ...form.value }) }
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
form input, form select { padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.9rem; }
.form-actions { display: flex; gap: 10px; margin-top: 8px; }
.table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
.table th, .table td { text-align: left; padding: 12px 16px; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
.table th { background: #f8fafc; color: #64748b; font-weight: 500; }
.tag { padding: 2px 12px; border-radius: 20px; font-size: 0.8rem; }
.active { background: #d1fae5; color: #059669; }
.inactive { background: #fee2e2; color: #dc2626; }
.actions { display: flex; gap: 6px; }
.btn-sm { padding: 4px 8px; border: none; background: none; cursor: pointer; font-size: 1rem; }
</style>
