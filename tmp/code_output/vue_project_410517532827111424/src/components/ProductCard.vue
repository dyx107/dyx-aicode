<template>
  <div class="product-card">
    <div class="img-wrap">
      <img :src="product.img" :alt="product.name" loading="lazy" />
    </div>
    <div class="info">
      <h3 class="pname">{{ product.name }}</h3>
      <div class="price-row">
        <span class="price">¥{{ product.price }}</span>
        <button class="add-btn" @click="$emit('addToCart', product)">加入购物车</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ product: { type: Object, required: true } })
defineEmits(['addToCart'])
</script>

<style scoped>
.product-card{background:#fff;border-radius:10px;overflow:hidden;border:1px solid var(--border);transition:transform .2s,box-shadow .2s}
.product-card:hover{transform:translateY(-3px);box-shadow:0 6px 20px rgba(0,0,0,.1)}
.img-wrap{aspect-ratio:1;overflow:hidden;background:var(--bg)}
.img-wrap img{width:100%;height:100%;object-fit:cover;transition:transform .3s}
.product-card:hover .img-wrap img{transform:scale(1.05)}
.info{padding:10px 12px 12px}
.pname{font-size:14px;font-weight:500;margin-bottom:8px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.price-row{display:flex;align-items:center;justify-content:space-between}
.price{font-size:18px;font-weight:700;color:var(--text)}
.add-btn{padding:5px 12px;border-radius:6px;background:var(--primary);color:#fff;font-size:12px;font-weight:600;border:none;cursor:pointer;transition:background .2s}
.add-btn:hover{background:var(--primary-dark)}
</style>
