<template>
  <div class="new-arrivals-page">
    <section class="page-banner">
      <div class="container">
        <h1>✨ 新品首发</h1>
        <p>每周上新，带你发现最新好物</p>
      </div>
    </section>

    <section class="container section">
      <div class="section-header">
        <h2>📦 本周上新</h2>
      </div>
      <div class="product-grid">
        <ProductCard v-for="p in newProducts" :key="p.id" :product="p" @addToCart="addItem" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { inject } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import { PRODUCTS } from '@/utils/data'

const addToCart = inject('addToCart')

const newProducts = PRODUCTS.slice().reverse().map((p, idx) => ({
  ...p,
  name: idx < 3 ? `【新品】${p.name}` : p.name,
  tag: idx < 3 ? 'NEW' : (idx < 6 ? '热销' : '')
}))
</script>

<style scoped>
.page-banner{background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;padding:48px 0;text-align:center}
.page-banner h1{font-size:32px;margin-bottom:8px}
.page-banner p{font-size:15px;opacity:.9}
.section{padding:32px 0}
.section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
.section-header h2{font-size:20px;font-weight:700}
.product-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
@media(max-width:480px){.product-grid{grid-template-columns:repeat(2,1fr);gap:10px}}
</style>
