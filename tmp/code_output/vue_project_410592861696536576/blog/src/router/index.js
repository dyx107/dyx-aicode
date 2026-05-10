import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import PostDetail from '@/pages/PostDetail.vue'
import TagPosts from '@/pages/TagPosts.vue'
import About from '@/pages/About.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/post/:id', name: 'PostDetail', component: PostDetail },
  { path: '/tag/:tag', name: 'TagPosts', component: TagPosts },
  { path: '/about', name: 'About', component: About }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
