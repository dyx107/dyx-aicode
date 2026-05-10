<template>
  <div class="dashboard">
    <h2>数据展示</h2>

    <div v-if="loading" class="loading">加载中...</div>

    <template v-else>
      <!-- Stats -->
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-num">{{ data.totalUsers }}</div><div class="stat-label">总用户</div></div>
        <div class="stat-card"><div class="stat-num">{{ data.totalPosts }}</div><div class="stat-label">总文章</div></div>
        <div class="stat-card"><div class="stat-num">{{ data.totalTodos }}</div><div class="stat-label">总任务</div></div>
        <div class="stat-card"><div class="stat-num">{{ data.completedTodos }}</div><div class="stat-label">已完成任务</div></div>
      </div>

      <!-- Chart bar -->
      <div class="chart-section">
        <h3>用户发帖数排行</h3>
        <div class="bar-chart">
          <div class="bar-item" v-for="item in data.postsByUser" :key="item.name">
            <div class="bar-label">{{ item.name }}</div>
            <div class="bar-track">
              <div class="bar-fill" :style="{ width: (item.count / maxPosts) * 100 + '%' }"></div>
            </div>
            <div class="bar-value">{{ item.count }}</div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getDashboardData } from '@/api/index.js'

const data = ref({ totalUsers: 0, totalPosts: 0, totalTodos: 0, completedTodos: 0, postsByUser: [] })
const loading = ref(true)

onMounted(async () => {
  data.value = await getDashboardData()
  loading.value = false
})

const maxPosts = computed(() => Math.max(...data.value.postsByUser.map(p => p.count), 1))
</script>

<style scoped>
.dashboard { max-width: 960px; margin: 0 auto; }
.dashboard h2 { font-size: 1.3rem; font-weight: 600; margin-bottom: 20px; }
.loading { text-align: center; padding: 48px 0; color: #94a3b8; }
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 32px; }
.stat-card { background: white; border-radius: 12px; padding: 24px; text-align: center; box-shadow: 0 1px 4px rgba(0,0,0,0.06); transition: transform 0.2s; }
.stat-card:hover { transform: translateY(-3px); }
.stat-num { font-size: 1.6rem; font-weight: 700; color: #2563eb; }
.stat-label { font-size: 0.8rem; color: #64748b; margin-top: 4px; }
.chart-section h3 { font-size: 1rem; font-weight: 600; margin-bottom: 16px; color: #1a3a5c; }
.bar-chart { display: flex; flex-direction: column; gap: 12px; }
.bar-item { display: flex; align-items: center; gap: 12px; }
.bar-label { width: 60px; font-size: 0.85rem; color: #475569; text-align: right; flex-shrink: 0; }
.bar-track { flex: 1; height: 24px; background: #f1f5f9; border-radius: 6px; overflow: hidden; }
.bar-fill { height: 100%; background: linear-gradient(90deg, #3b82f6, #8b5cf6); border-radius: 6px; transition: width 0.6s ease; min-width: 4px; }
.bar-value { width: 30px; font-size: 0.85rem; font-weight: 600; color: #1a3a5c; }
@media (max-width: 768px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .stat-grid { grid-template-columns: 1fr; } }
</style>
