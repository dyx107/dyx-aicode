import { createRouter, createWebHashHistory } from 'vue-router'
import Gallery from '@/pages/Gallery.vue'
import About from '@/pages/About.vue'
import Contact from '@/pages/Contact.vue'

const routes = [
  { path: '/', name: 'Gallery', component: Gallery },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
