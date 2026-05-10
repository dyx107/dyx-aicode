import { reactive } from 'vue'

const store = reactive({
  users: [
    { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: '启用' },
    { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑', status: '启用' },
    { id: 3, name: '王五', email: 'wangwu@example.com', role: '普通用户', status: '禁用' }
  ],
  products: [
    { id: 1, name: '智能手表', category: '数码', price: 299, stock: 150 },
    { id: 2, name: '运动跑鞋', category: '运动', price: 459, stock: 230 },
    { id: 3, name: '蓝牙耳机', category: '数码', price: 199, stock: 89 }
  ],
  orders: [
    { id: 1001, user: '张三', total: 598, status: '已发货', date: '2025-01-15' },
    { id: 1002, user: '李四', total: 459, status: '待付款', date: '2025-01-18' },
    { id: 1003, user: '王五', total: 199, status: '已完成', date: '2025-01-20' }
  ],
  nextUserId: 4,
  nextProductId: 4,
  nextOrderId: 1004,

  addUser(user) { user.id = this.nextUserId++; this.users.push(user) },
  updateUser(id, data) { const i = this.users.findIndex(u => u.id === id); if (i > -1) Object.assign(this.users[i], data) },
  deleteUser(id) { this.users = this.users.filter(u => u.id !== id) },

  addProduct(p) { p.id = this.nextProductId++; this.products.push(p) },
  updateProduct(id, data) { const i = this.products.findIndex(p => p.id === id); if (i > -1) Object.assign(this.products[i], data) },
  deleteProduct(id) { this.products = this.products.filter(p => p.id !== id) },

  addOrder(o) { o.id = this.nextOrderId++; this.orders.push(o) },
  updateOrder(id, data) { const i = this.orders.findIndex(o => o.id === id); if (i > -1) Object.assign(this.orders[i], data) },
  deleteOrder(id) { this.orders = this.orders.filter(o => o.id !== id) }
})

export default store
