import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import { createStore } from './store.js'

const store = createStore()
const app = createApp(App)

app.use(router)
app.provide('store', store)
app.mount('#app')
