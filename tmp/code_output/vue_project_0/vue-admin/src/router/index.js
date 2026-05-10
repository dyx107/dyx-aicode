import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Dashboard from '@/views/Dashboard.vue'
import UserList from '@/views/UserList.vue'
import UserDetail from '@/views/UserDetail.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/dashboard', component: Dashboard },
  { path: '/users', component: UserList },
  { path: '/users/:id', component: UserDetail }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
