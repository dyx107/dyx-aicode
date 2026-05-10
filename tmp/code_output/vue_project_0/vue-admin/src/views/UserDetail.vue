<template>
  <div class="user-detail">
    <div class="detail-header">
      <router-link to="/users" class="back-link">← 返回列表</router-link>
      <h2>用户详情</h2>
    </div>

    <div v-if="loading" class="loading">加载中...</div>
    <div v-else-if="!user" class="empty">未找到该用户</div>

    <div v-else class="detail-card">
      <div class="detail-avatar">
        <span class="avatar-lg">{{ user.name.charAt(0) }}</span>
      </div>
      <div class="detail-info">
        <div class="info-item"><label>姓名</label><span>{{ user.name }}</span></div>
        <div class="info-item"><label>邮箱</label><span>{{ user.email }}</span></div>
        <div class="info-item"><label>手机</label><span>{{ user.phone }}</span></div>
        <div class="info-item"><label>公司</label><span>{{ user.company }}</span></div>
        <div class="info-item"><label>状态</label><span class="badge" :class="statusClass(user.status)">{{ user.status }}</span></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const store = inject('store')
const user = ref(null)
const loading = ref(true)

onMounted(async () => {
  if (store.state.users.length === 0) {
    await store.actions.fetchUsers()
  }
  const found = store.state.users.find(u => u.id === Number(route.params.id))
  user.value = found || null
  loading.value = false
})

function statusClass(s) { return s === '活跃' ? 'active' : s === '忙碌' ? 'busy' : 'offline' }
</script>

<style scoped>
.user-detail { max-width: 600px; margin: 0 auto; }
.detail-header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
.detail-header h2 { font-size: 1.3rem; font-weight: 600; }
.back-link { color: #2563eb; font-size: 0.9rem; font-weight: 500; }
.back-link:hover { text-decoration: underline; }
.loading, .empty { text-align: center; padding: 48px 0; color: #94a3b8; font-size: 0.9rem; }
.detail-card { background: white; border-radius: 12px; padding: 32px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); display: flex; gap: 32px; align-items: flex-start; }
.detail-avatar { flex-shrink: 0; }
.avatar-lg { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 700; }
.detail-info { flex: 1; display: flex; flex-direction: column; gap: 16px; }
.info-item { display: flex; align-items: center; gap: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px; }
.info-item label { width: 60px; font-size: 0.85rem; color: #94a3b8; flex-shrink: 0; }
.info-item span { font-size: 0.9rem; color: #1e293b; }
.badge { font-size: 0.75rem; padding: 3px 12px; border-radius: 20px; font-weight: 500; }
.active { background: #dcfce7; color: #16a34a; }
.busy { background: #fef9c3; color: #ca8a04; }
.offline { background: #f1f5f9; color: #64748b; }
@media (max-width: 480px) { .detail-card { flex-direction: column; align-items: center; text-align: center; } .info-item { flex-direction: column; align-items: flex-start; gap: 4px; } }
</style>
