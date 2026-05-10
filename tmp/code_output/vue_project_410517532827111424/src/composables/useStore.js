import { reactive, computed } from 'vue'
import { COUPONS, PRODUCTS } from '@/utils/data'

const state = reactive({
  cart: [],
  orders: [],
  myCoupons: [],
  points: 0,
  pointsLog: [],
  user: ''
})

// 模拟用户数据
const USERS = new Map()

function saveState() {
  try {
    localStorage.setItem('shop_state', JSON.stringify(state))
  } catch (e) {}
}

function loadState() {
  try {
    const saved = localStorage.getItem('shop_state')
    if (saved) {
      const data = JSON.parse(saved)
      Object.assign(state, data)
    }
    // 预置用户
    if (!USERS.has('admin')) {
      USERS.set('admin', { password: '123456' })
    }
  } catch (e) {}
}

loadState()

export function useStore() {
  const isLoggedIn = computed(() => !!state.user)

  const cartTotal = computed(() => {
    return state.cart.reduce((sum, item) => {
      const p = PRODUCTS.find(pr => pr.id === item.id)
      return p ? sum + p.price * item.qty : sum
    }, 0)
  })

  function login(username) {
    state.user = username
    state.points = state.points || 100
    saveState()
  }

  function register(username) {
    state.user = username
    state.points = 100
    state.pointsLog.push({ reason: '新用户注册奖励', amount: 100 })
    // 送新人优惠券
    if (!state.myCoupons.some(c => c.id === 'c1')) {
      state.myCoupons.push({ ...COUPONS[0], id: 'c1', value: 10, name: '新人专享券', cond: '无门槛', used: false })
    }
    saveState()
  }

  function logout() {
    state.user = ''
    saveState()
  }

  function addToCart(id) {
    const exist = state.cart.find(i => i.id === id)
    if (exist) {
      exist.qty += 1
    } else {
      state.cart.push({ id, qty: 1 })
    }
    saveState()
  }

  function updateCart(id, delta) {
    const item = state.cart.find(i => i.id === id)
    if (!item) return
    item.qty += delta
    if (item.qty <= 0) {
      state.cart = state.cart.filter(i => i.id !== id)
    }
    saveState()
  }

  function removeFromCart(id) {
    state.cart = state.cart.filter(i => i.id !== id)
    saveState()
  }

  function clearCart() {
    state.cart = []
    saveState()
  }

  function addOrder(order) {
    state.orders.unshift(order)
    saveState()
  }

  function claimCoupon(couponId) {
    if (state.myCoupons.some(c => c.id === couponId)) return false
    const coupon = COUPONS.find(c => c.id === couponId)
    if (!coupon) return false
    state.myCoupons.push({ ...coupon, used: false })
    state.points += 10
    state.pointsLog.push({ reason: `领取优惠券「${coupon.name}」奖励`, amount: 10 })
    saveState()
    return true
  }

  function deductPoints(amount, reason) {
    state.points += amount
    state.pointsLog.push({ reason, amount })
    saveState()
  }

  return {
    state,
    isLoggedIn,
    cartTotal,
    login,
    register,
    logout,
    addToCart,
    updateCart,
    removeFromCart,
    clearCart,
    addOrder,
    claimCoupon,
    deductPoints
  }
}
