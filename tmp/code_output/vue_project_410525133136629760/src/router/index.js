import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '@/pages/Dashboard.vue'
import UserManage from '@/pages/UserManage.vue'
import ProductManage from '@/pages/ProductManage.vue'
import OrderManage from '@/pages/OrderManage.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/dashboard', name: 'Dashboard', component: Dashboard },
    { path: '/users', name: 'Users', component: UserManage },
    { path: '/products', name: 'Products', component: ProductManage },
    { path: '/orders', name: 'Orders', component: OrderManage }
  ]
})
