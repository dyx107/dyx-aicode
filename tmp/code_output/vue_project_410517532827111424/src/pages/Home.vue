<template>
  <div class="home-page page">
    <!-- Banner 精简 -->
    <section class="banner">
      <div class="container">
        <div class="banner-content">
          <h1>优品商城</h1>
          <p>好物不贵，生活有味</p>
        </div>
        <div class="banner-img">
          <img src="https://picsum.photos/seed/banner/600/300" alt="商城" />
        </div>
      </div>
    </section>

    <!-- 分类导航：精简为横向滚动 -->
    <section class="container">
      <div class="cats">
        <button
          v-for="cat in categories"
          :key="cat.key"
          :class="['cat-btn', { active: activeCat === cat.key }]"
          @click="activeCat = cat.key"
        >
          <span class="cat-icon">{{ cat.icon }}</span>
          <span>{{ cat.label }}</span>
        </button>
      </div>
    </section>

    <!-- 商品列表：精简，只展示前3个 -->
    <section class="container">
      <div class="section-header">
        <h2>{{ currentCat.label }}·精选</h2>
      </div>
      <div class="product-grid">
        <ProductCard v-for="p in filtered.slice(0, 3)" :key="p.id" :product="p" @addToCart="addToCart" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { PRODUCTS } from '@/utils/data'
import ProductCard from '@/components/ProductCard.vue'

const addToCart = inject('addToCart')

const categories = [
  { key: 'all', label: '全部', icon: '🔥' },
  { key: '数码', label: '数码', icon: '📱' },
  { key: '服饰', label: '服饰', icon: '👕' },
  { key: '美妆', label: '美妆', icon: '💄' },
  { key: '食品', label: '食品', icon: '🍪' },
]

const activeCat = ref('all')

const currentCat = computed(() => categories.find(c => c.key === activeCat.value))

const filtered = computed(() => {
  if (activeCat.value === 'all') return PRODUCTS
  return PRODUCTS.filter(p => p.cat === activeCat.value)
})
</script>

<style scoped>
.banner{background:linear-gradient(135deg,#eef2ff,#ede9fe);padding:32px 0;margin-bottom:20px}
.banner .container{display:flex;align-items:center;gap:32px}
.banner-content{flex:1}
.banner h1{font-size:28px;font-weight:800;margin-bottom:8px}
.banner p{font-size:15px;color:var(--text-light)}
.banner-img{flex:0 0 240px;border-radius:12px;overflow:hidden}
.cats{display:flex;gap:8px;margin-bottom:20px;overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch}
.cat-btn{display:flex;align-items:center;gap:4px;padding:8px 16px;border-radius:20px;border:1px solid var(--border);background:#fff;font-size:13px;font-weight:500;color:var(--text-light);white-space:nowrap;transition:all .2s;flex-shrink:0}
.cat-btn:hover{border-color:var(--primary);color:var(--primary)}
.cat-btn.active{background:var(--primary);color:#fff;border-color:var(--primary)}
.cat-icon{font-size:16px}
.section-header{margin-bottom:12px}
.section-header h2{font-size:18px;font-weight:700}
.product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
@media(max-width:768px){
  .banner h1{font-size:22px}
  .banner .container{flex-direction:column;gap:16px}
  .banner-img{flex:0 0 auto;width:100%;max-width:300px}
  .product-grid{grid-template-columns:repeat(3,1fr);gap:10px}
}
@media(max-width:480px){
  .banner{padding:20px 0}
  .banner h1{font-size:20px}
  .product-grid{grid-template-columns:repeat(2,1fr);gap:8px}
}
</style>
