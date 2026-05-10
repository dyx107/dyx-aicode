import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import FlashSale from '@/pages/FlashSale.vue'
import NewArrivals from '@/pages/NewArrivals.vue'
import Brands from '@/pages/Brands.vue'
import Cart from '@/pages/Cart.vue'
import Orders from '@/pages/Orders.vue'
import Coupons from '@/pages/Coupons.vue'
import Profile from '@/pages/Profile.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/flash-sale', name: 'FlashSale', component: FlashSale },
  { path: '/new-arrivals', name: 'NewArrivals', component: NewArrivals },
  { path: '/brands', name: 'Brands', component: Brands },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/orders', name: 'Orders', component: Orders },
  { path: '/coupons', name: 'Coupons', component: Coupons },
  { path: '/profile', name: 'Profile', component: Profile },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
