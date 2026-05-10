<template>
  <div class="user-list">
    <div class="page-header">
      <h2>用户管理</h2>
      <div class="search-box">
        <input v-model="search" placeholder="搜索姓名或邮箱..." @input="currentPage = 1" />
      </div>
    </div>

    <div v-if="filteredUsers.length === 0" class="empty">无匹配用户</div>

    <table v-else class="user-table">
      <thead>
        <tr>
          <th>姓名</th>
          <th>邮箱</th>
          <th>手机</th>
          <th>公司</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in pagedUsers" :key="user.id">
          <td>
            <div class="user-cell">
              <span class="avatar-sm">{{ user.name.charAt(0) }}</span>
              <span>{{ user.name }}</span>
            </div>
          </td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone }}</td>
          <td>{{ user.company }}</td>
          <td><span class="badge" :class="statusClass(user.status)">{{ user.status }}</span></td>
          <td><router-link :to="'/users/' + user.id" class="view-link">查看</router-link></td>
        </tr>
      </tbody>
    </table>

    <div class="pagination" v-if="totalPages > 1">
      <button :disabled="currentPage === 1" @click="currentPage--" class="page-btn">上一页</button>
      <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
      <button :disabled="currentPage === totalPages" @click="currentPage++" class="page-btn">下一页</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, inject } from 'vue'

const store = inject('store')
const search = ref('')
const currentPage = ref(1)
const pageSize = 5

onMounted(async () => {
  if (store.state.users.length === 0) {
    await store.actions.fetchUsers()
  }
})

const filteredUsers = computed(() => {
  const s = search.value.trim().toLowerCase()
  if (!s) return store.state.users
  return store.state.users.filter(u => u.name.includes(s) || u.email.includes(s))
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredUsers.value.length / pageSize)))

const pagedUsers = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredUsers.value.slice(start, start + pageSize)
})

function statusClass(s) { return s === '活跃' ? 'active' : s === '忙碌' ? 'busy' : 'offline' }
</script>

<style scoped>
.user-list { max-width: 960px; margin: 0 auto; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px; }
.page-header h2 { font-size: 1.3rem; font-weight: 600; }
.search-box input { padding: 8px 16px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.85rem; outline: none; width: 240px; transition: border-color 0.2s; }
.search-box input:focus { border-color: #2563eb; }
.user-table { width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.user-table th { background: #f8fafc; font-size: 0.8rem; font-weight: 600; color: #64748b; text-align: left; padding: 14px 16px; border-bottom: 1px solid #e2e8f0; }
.user-table td { padding: 14px 16px; font-size: 0.88rem; border-bottom: 1px solid #f1f5f9; }
.user-cell { display: flex; align-items: center; gap: 10px; }
.avatar-sm { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; display: inline-flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.8rem; flex-shrink: 0; }
.badge { font-size: 0.75rem; padding: 3px 12px; border-radius: 20px; font-weight: 500; }
.active { background: #dcfce7; color: #16a34a; }
.busy { background: #fef9c3; color: #ca8a04; }
.offline { background: #f1f5f9; color: #64748b; }
.view-link { color: #2563eb; font-weight: 500; font-size: 0.85rem; }
.view-link:hover { text-decoration: underline; }
.empty { text-align: center; padding: 48px 0; color: #94a3b8; font-size: 0.9rem; }
.pagination { display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 20px; }
.page-btn { padding: 8px 20px; border: 1px solid #e2e8f0; background: white; border-radius: 8px; cursor: pointer; font-size: 0.85rem; color: #475569; transition: background 0.2s; }
.page-btn:hover:not(:disabled) { background: #f1f5f9; }
.page-btn:disabled { opacity: 0.4; cursor: default; }
.page-info { font-size: 0.85rem; color: #64748b; }
@media (max-width: 768px) { .search-box input { width: 100%; } .user-table { font-size: 0.8rem; } .user-table th, .user-table td { padding: 10px 8px; } }
</style>
