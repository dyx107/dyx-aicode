<template>
  <div>
    <div class="header-bar"><h2 class="page-title">👤 用户管理</h2><button class="btn" @click="showForm = true">+ 新增用户</button></div>
    <div v-if="showForm" class="card form-card">
      <h3>{{ editingId ? '编辑用户' : '新增用户' }}</h3>
      <div class="form-row"><input v-model="form.name" placeholder="姓名" /><input v-model="form.email" placeholder="邮箱" /></div>
      <div class="form-row">
        <select v-model="form.role"><option disabled value="">角色</option><option>管理员</option><option>编辑</option><option>普通用户</option></select>
        <select v-model="form.status"><option disabled value="">状态</option><option>启用</option><option>禁用</option></select>
      </div>
      <div class="form-actions">
        <button class="btn primary" @click="saveUser">保存</button>
        <button class="btn gray" @click="cancelForm">取消</button>
      </div>
    </div>
    <div class="card"><table><thead><tr><th>ID</th><th>姓名</th><th>邮箱</th><th>角色</th><th>状态</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="u in store.users" :key="u.id">
          <td>{{ u.id }}</td><td>{{ u.name }}</td><td>{{ u.email }}</td><td>{{ u.role }}</td>
          <td><span :class="'badge ' + (u.status === '启用' ? 'active' : 'disabled')">{{ u.status }}</span></td>
          <td class="actions">
            <button class="btn-sm" @click="editUser(u)">编辑</button>
            <button class="btn-sm danger" @click="store.deleteUser(u.id)">删除</button>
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
const form = reactive({ name: '', email: '', role: '', status: '' })
function saveUser() {
  if (!form.name || !form.email) return alert('请填写完整信息')
  if (editingId.value) { store.updateUser(editingId.value, { ...form }); editingId.value = null }
  else store.addUser({ ...form })
  cancelForm()
}
function editUser(u) { editingId.value = u.id; Object.assign(form, { name: u.name, email: u.email, role: u.role, status: u.status }); showForm.value = true }
function cancelForm() { showForm.value = false; editingId.value = null; form.name = ''; form.email = ''; form.role = ''; form.status = '' }
</script>
<style scoped>
.header-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.btn { padding: 8px 20px; border: none; border-radius: 8px; cursor: pointer; font-size: 0.9rem; background: #2563eb; color: #fff; }
.btn.gray { background: #e2e8f0; color: #475569; }
.btn-sm { padding: 4px 12px; border: none; border-radius: 6px; cursor: pointer; font-size: 0.8rem; background: #e2e8f0; color: #475569; }
.btn-sm.danger { background: #fee2e2; color: #dc2626; }
.form-card { margin-bottom: 20px; padding: 20px; }
.form-row { display: flex; gap: 12px; margin-bottom: 12px; }
.form-row input, .form-row select { flex: 1; padding: 8px 12px; border: 1px solid #d1d9e6; border-radius: 8px; font-size: 0.9rem; }
.form-actions { display: flex; gap: 10px; margin-top: 12px; }
.actions { display: flex; gap: 6px; }
.badge { padding: 2px 10px; border-radius: 12px; font-size: 0.8rem; }
.badge.active { background: #dcfce7; color: #16a34a; }
.badge.disabled { background: #fee2e2; color: #dc2626; }
</style>
