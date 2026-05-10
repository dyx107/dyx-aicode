import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './pages/Home.vue'
import PostDetail from './pages/PostDetail.vue'
import About from './pages/About.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/post/:id', name: 'post', component: PostDetail },
  { path: '/about', name: 'about', component: About }
]

export default createRouter({ history: createWebHashHistory(), routes })
