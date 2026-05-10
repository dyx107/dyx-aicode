<template>
  <div class="coupons-page page container">
    <h1 class="page-title">领券中心</h1>
    <div v-if="!isLoggedIn" class="empty-state">
      <p>请先登录再领取优惠券</p>
      <router-link to="/profile" class="btn-primary">去登录</router-link>
    </div>
    <template v-else>
      <!-- 可用券 -->
      <section class="coupon-section">
        <h3>可领取优惠券</h3>
        <div class="coupon-list">
          <div v-for="c in COUPONS" :key="c.id" class="coupon-card" :class="{ claimed: myIds.has(c.id) }">
            <div class="coupon-left">
              <span class="coupon-icon">{{ c.icon }}</span>
              <div class="coupon-info">
                <span class="coupon-value">¥{{ c.value }}</span>
                <span class="coupon-name">{{ c.name }}</span>
                <span class="coupon-cond">{{ c.cond }}</span>
                <span class="coupon-exp">有效期至：{{ c.exp }}</span>
              </div>
            </div>
            <button v-if="!myIds.has(c.id)" class="claim-btn" @click="claim(c.id)">立即领取</button>
            <span v-else class="claimed-label">已领取</span>
          </div>
        </div>
      </section>

      <!-- 我的券 -->
      <section class="coupon-section">
        <h3>我的优惠券（{{ state.myCoupons.length }}）</h3>
        <div v-if="state.myCoupons.length === 0" class="no-coupon">还没有领取过优惠券</div>
        <div v-else class="coupon-list">
          <div v-for="c in state.myCoupons" :key="c.id" class="coupon-card my" :class="{ used: c.used }">
            <div class="coupon-left">
              <span class="coupon-icon">{{ c.icon || '🎫' }}</span>
              <div class="coupon-info">
                <span class="coupon-value">¥{{ c.value }}</span>
                <span class="coupon-name">{{ c.name }}</span>
                <span class="coupon-cond">{{ c.cond }}</span>
              </div>
            </div>
            <span class="coupon-state">{{ c.used ? '已使用' : '未使用' }}</span>
          </div>
        </div>
      </section>

      <!-- 积分 -->
      <section class="points-section">
        <h3>积分商城</h3>
        <div class="points-card">
          <div class="points-main">
            <span class="points-icon">🏆</span>
            <div>
              <div class="points-num">{{ state.points }}</div>
              <div class="points-label">当前积分</div>
            </div>
          </div>
          <div class="points-history">
            <h4>积分记录</h4>
            <div v-for="(log, i) in state.pointsLog.slice().reverse().slice(0, 10)" :key="i" class="points-log-item">
              <span>{{ log.reason }}</span>
              <span :class="log.amount > 0 ? 'pos' : 'neg'">{{ log.amount > 0 ? '+' : '' }}{{ log.amount }}</span>
            </div>
            <div v-if="state.pointsLog.length === 0" class="no-coupon">暂无记录</div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { COUPONS } from '@/utils/data'
import { useStore } from '@/composables/useStore'

const { state, isLoggedIn, claimCoupon } = useStore()
const toast = inject('toast')

const myIds = computed(() => new Set(state.myCoupons.map(c => c.id)))

function claim(id) {
  const ok = claimCoupon(id)
  if (ok) {
    toast('领取成功！积+10')
  } else {
    toast('领取失败，可能已领取')
  }
}
</script>

<style scoped>
.page-title{font-size:22px;font-weight:700;margin:20px 0}
.empty-state{text-align:center;padding:60px 0;color:var(--text-light)}
.empty-state p{margin-bottom:16px;font-size:16px}
.btn-primary{display:inline-block;padding:10px 24px;border-radius:8px;background:var(--primary);color:#fff;font-weight:600;border:none;font-size:14px;text-decoration:none}
.coupon-section{margin-bottom:28px}
.coupon-section h3{font-size:16px;font-weight:600;margin-bottom:12px}
.coupon-list{display:flex;flex-direction:column;gap:10px}
.coupon-card{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;background:#fff;border-radius:10px;border:1px solid var(--border);transition:all .2s}
.coupon-card.claimed{opacity:.5}
.coupon-card.my.used{opacity:.5;background:var(--bg)}
.coupon-left{display:flex;align-items:center;gap:12px}
.coupon-icon{font-size:28px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:var(--bg);border-radius:10px}
.coupon-info{display:flex;flex-direction:column;gap:2px}
.coupon-value{font-size:20px;font-weight:800;color:var(--danger)}
.coupon-name{font-size:14px;font-weight:600}
.coupon-cond{font-size:12px;color:var(--text-light)}
.coupon-exp{font-size:11px;color:var(--text-light)}
.claim-btn{padding:8px 18px;border-radius:8px;background:var(--primary);color:#fff;font-weight:600;border:none;font-size:13px;white-space:nowrap;transition:background .2s}
.claim-btn:hover{background:var(--primary-dark)}
.claimed-label,.coupon-state{font-size:13px;color:var(--text-light);font-weight:500}
.coupon-state{padding:4px 12px;border-radius:12px;background:var(--bg)}
.no-coupon{color:var(--text-light);font-size:14px;text-align:center;padding:20px}
.points-card{background:#fff;border-radius:12px;border:1px solid var(--border);padding:20px}
.points-main{display:flex;align-items:center;gap:12px;margin-bottom:20px}
.points-icon{font-size:36px}
.points-num{font-size:32px;font-weight:800;color:var(--primary)}
.points-label{font-size:13px;color:var(--text-light)}
.points-history h4{font-size:14px;font-weight:600;margin-bottom:10px}
.points-log-item{display:flex;justify-content:space-between;padding:6px 0;font-size:13px;border-bottom:1px solid var(--bg)}
.points-log-item .pos{color:var(--success);font-weight:600}
.points-log-item .neg{color:var(--danger);font-weight:600}
</style>
