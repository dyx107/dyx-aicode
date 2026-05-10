<template>
  <div class="brands-page">
    <section class="page-banner">
      <div class="container">
        <h1>🏷️ 品牌馆</h1>
        <p>汇聚全球知名品牌，官方正品保障</p>
      </div>
    </section>

    <section class="container section">
      <div class="brand-grid">
        <div v-for="b in brands" :key="b.name" class="brand-card" @click="selected = b.name">
          <div class="brand-icon">{{ b.icon }}</div>
          <h3>{{ b.name }}</h3>
          <p>{{ b.desc }}</p>
        </div>
      </div>
    </section>

    <section v-if="selected" class="container section">
      <div class="section-header">
        <h2>{{ selected }} 精选商品</h2>
      </div>
      <div class="product-grid">
        <ProductCard v-for="p in brandProducts" :key="p.id" :product="p" @addToCart="addItem" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import { PRODUCTS } from '@/utils/data'

const addToCart = inject('addToCart')

const brands = [
  { name: '华为', icon: '📱', desc: '全球领先的ICT基础设施和智能终端提供商' },
  { name: '小米', icon: '📲', desc: '专注于智能手机、智能硬件和IoT平台' },
  { name: '苹果', icon: '🍎', desc: '全球最具价值的科技公司之一' },
  { name: '三星', icon: '⭐', desc: '全球知名的消费电子与信息技术公司' },
  { name: '索尼', icon: '🎮', desc: '日本跨国企业，业务涵盖电子、游戏、娱乐' },
  { name: '戴森', icon: '🌀', desc: '英国创新科技公司，以高端家电闻名' },
]

const selected = ref('')

const brandProducts = computed(() => {
  return PRODUCTS.filter(p => {
    const i = PRODUCTS.indexOf(p)
    const brand = brands[i % brands.length]
    return brand.name === selected.value
  })
})

function addItem(p) {
  addToCart(p)
}
</script>

<style scoped>
.page-banner{background:linear-gradient(135deg,#11998e,#38ef7d);color:#fff;padding:48px 0;text-align:center}
.page-banner h1{font-size:32px;margin-bottom:8px}
.page-banner p{font-size:15px;opacity:.9}
.section{padding:32px 0}
.section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
.section-header h2{font-size:20px;font-weight:700}
.brand-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
.brand-card{background:#fff;border:1px solid var(--border);border-radius:12px;padding:24px;text-align:center;cursor:pointer;transition:all .2s}
.brand-card:hover{transform:translateY(-3px);box-shadow:0 6px 20px rgba(0,0,0,.1);border-color:var(--primary)}
.brand-icon{font-size:40px;margin-bottom:8px}
.brand-card h3{font-size:16px;font-weight:600;margin-bottom:6px}
.brand-card p{font-size:12px;color:var(--text-light);line-height:1.5}
.product-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
@media(max-width:480px){.brand-grid{grid-template-columns:repeat(2,1fr)}.product-grid{grid-template-columns:repeat(2,1fr);gap:10px}}
</style>
