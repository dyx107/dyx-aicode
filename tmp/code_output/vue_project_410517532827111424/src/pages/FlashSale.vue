<template>
  <div class="flash-sale-page">
    <section class="page-banner">
      <div class="container">
        <h1>⏰ 限时秒杀</h1>
        <p>每日精选好货，限时超低折扣，手慢无！</p>
        <div class="countdown">
          <span class="label">距本场结束</span>
          <span class="time">{{ tStr }}</span>
        </div>
      </div>
    </section>

    <section class="container section">
      <div class="section-header">
        <h2>🔥 正在抢购</h2>
      </div>
      <div class="product-grid">
        <ProductCard v-for="p in flashProducts" :key="p.id" :product="p" @addToCart="addItem" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { inject } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import { PRODUCTS } from '@/utils/data'

const addToCart = inject('addToCart')

const flashProducts = PRODUCTS.slice(0, 8).map((p, i) => ({
  ...p,
  price: Math.round(p.price * (i < 3 ? 0.5 : i < 6 ? 0.6 : 0.7)),
  original: p.price
}))

// countdown
const totalSec = ref(2 * 3600 + 15 * 60 + 30)
let timer = null

const tStr = computed(() => {
  const h = Math.floor(totalSec.value / 3600)
  const m = Math.floor((totalSec.value % 3600) / 60)
  const s = totalSec.value % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

onMounted(() => {
  timer = setInterval(() => {
    if (totalSec.value > 0) totalSec.value--
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

function addItem(p) {
  addToCart(p)
}
</script>

<style scoped>
.page-banner{background:linear-gradient(135deg,#ff6b35,#ff2d55);color:#fff;padding:48px 0;text-align:center}
.page-banner h1{font-size:32px;margin-bottom:8px}
.page-banner p{font-size:15px;opacity:.9;margin-bottom:16px}
.countdown{display:inline-flex;align-items:center;gap:10px;background:rgba(0,0,0,.2);padding:10px 24px;border-radius:12px}
.label{font-size:14px;opacity:.9}
.time{font-size:28px;font-weight:800;letter-spacing:2px;font-variant-numeric:tabular-nums}
.section{padding:32px 0}
.section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
.section-header h2{font-size:20px;font-weight:700}
.product-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
@media(max-width:480px){.product-grid{grid-template-columns:repeat(2,1fr);gap:10px}}
</style>
