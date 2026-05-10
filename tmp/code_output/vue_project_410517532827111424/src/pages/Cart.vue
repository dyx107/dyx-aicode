<template>
  <div class="cart-page page container">
    <h1 class="page-title">购物车</h1>
    <div v-if="!isLoggedIn" class="empty-state">
      <p>请先登录再查看购物车</p>
      <router-link to="/profile" class="btn-primary">去登录</router-link>
    </div>
    <div v-else-if="state.cart.length === 0" class="empty-state">
      <p>购物车还是空的</p>
      <router-link to="/" class="btn-primary">去逛逛</router-link>
    </div>
    <template v-else>
      <div class="cart-items">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <img :src="item.img" :alt="item.name" class="item-img" />
          <div class="item-info">
            <h4>{{ item.name }}</h4>
            <p>{{ item.desc }}</p>
            <span class="item-price">¥{{ item.price }}</span>
          </div>
          <div class="item-ctrl">
            <button @click="updateCart(item.id, -1)" :disabled="item.qty <= 1">−</button>
            <span>{{ item.qty }}</span>
            <button @click="updateCart(item.id, 1)">+</button>
          </div>
          <div class="item-subtotal">¥{{ (item.price * item.qty).toFixed(0) }}</div>
          <button class="remove-btn" @click="removeFromCart(item.id)">×</button>
        </div>
      </div>
      <div class="cart-footer">
        <div class="cart-summary">
          <span>已选 <strong>{{ totalCount }}</strong> 件</span>
          <span>合计：<strong class="total-price">¥{{ cartTotal.toFixed(0) }}</strong></span>
        </div>
        <button class="btn-primary btn-lg" @click="checkout">去结算</button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { useStore } from '@/composables/useStore'
import { PRODUCTS } from '@/utils/data'
import { useRouter } from 'vue-router'

const { state, isLoggedIn, cartTotal, updateCart, removeFromCart, clearCart, addOrder } = useStore()
const router = useRouter()
const toast = inject('toast')

const cartItems = computed(() => {
  return state.cart.map(c => {
    const p = PRODUCTS.find(pr => pr.id === c.id)
    return p ? { ...p, qty: c.qty } : null
  }).filter(Boolean)
})

const totalCount = computed(() => state.cart.reduce((s, i) => s + i.qty, 0))

function checkout() {
  if (state.cart.length === 0) return
  const order = {
    id: 'ORD' + Date.now(),
    items: cartItems.value.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
    total: cartTotal.value,
    status: '待发货',
    time: new Date().toLocaleString('zh-CN'),
    address: '北京市朝阳区建国路88号'
  }
  addOrder(order)
  clearCart()
  toast('下单成功！')
  router.push('/orders')
}
</script>

<style scoped>
.page-title{font-size:22px;font-weight:700;margin:20px 0}
.empty-state{text-align:center;padding:60px 0;color:var(--text-light)}
.empty-state p{margin-bottom:16px;font-size:16px}
.btn-primary{display:inline-block;padding:10px 24px;border-radius:8px;background:var(--primary);color:#fff;font-weight:600;border:none;font-size:14px;transition:background .2s}
.btn-primary:hover{background:var(--primary-dark)}
.btn-lg{padding:12px 36px;font-size:16px}
.cart-items{display:flex;flex-direction:column;gap:12px;margin-bottom:20px}
.cart-item{display:flex;align-items:center;gap:12px;background:#fff;padding:12px;border-radius:10px;border:1px solid var(--border)}
.item-img{width:80px;height:80px;border-radius:8px;object-fit:cover;flex-shrink:0}
.item-info{flex:1;min-width:0}
.item-info h4{font-size:14px;font-weight:600;margin-bottom:2px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.item-info p{font-size:12px;color:var(--text-light);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.item-price{font-size:16px;font-weight:700;color:var(--danger)}
.item-ctrl{display:flex;align-items:center;gap:0;border:1px solid var(--border);border-radius:8px;overflow:hidden;flex-shrink:0}
.item-ctrl button{width:32px;height:32px;border:none;background:var(--bg);font-size:16px;font-weight:600;transition:background .2s}
.item-ctrl button:hover{background:var(--border)}
.item-ctrl button:disabled{opacity:.3}
.item-ctrl span{width:32px;text-align:center;font-size:14px;font-weight:600}
.item-subtotal{font-weight:700;font-size:16px;min-width:70px;text-align:right}
.remove-btn{background:none;border:none;font-size:22px;color:var(--text-light);padding:4px;transition:color .2s}
.remove-btn:hover{color:var(--danger)}
.cart-footer{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;background:#fff;border-radius:12px;border:1px solid var(--border);position:sticky;bottom:0;box-shadow:0 -2px 10px rgba(0,0,0,.04)}
.cart-summary{display:flex;gap:20px;font-size:14px}
.total-price{font-size:22px;color:var(--danger)}
@media(max-width:768px){
  .cart-item{flex-wrap:wrap;gap:8px}
  .item-subtotal{min-width:auto}
  .cart-footer{flex-direction:column;gap:12px}
}
</style>
