import { reactive, computed } from 'vue'

const state = reactive({
  users: [
    { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: '启用' },
    { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑', status: '启用' },
    { id: 3, name: '王五', email: 'wangwu@example.com', role: '普通用户', status: '禁用' }
  ],
  products: [
    { id: 1, name: '笔记本电脑', price: 5999, stock: 120, category: '数码' },
    { id: 2, name: '机械键盘', price: 399, stock: 300, category: '外设' },
    { id: 3, name: '无线鼠标', price: 129, stock: 500, category: '外设' }
  ],
  orders: [
    { id: 1001, userName: '张三', productName: '笔记本电脑', quantity: 1, total: 5999, status: '已完成', date: '2025-03-01' },
    { id: 1002, userName: '李四', productName: '机械键盘', quantity: 2, total: 798, status: '已发货', date: '2025-03-05' },
    { id: 1003, userName: '王五', productName: '无线鼠标', quantity: 3, total: 387, status: '处理中', date: '2025-03-10' }
  ],
  nextId: { user: 4, product: 4, order: 1004 }
})

const stats = computed(() => ({
  userCount: state.users.length,
  productCount: state.products.length,
  orderCount: state.orders.length,
  totalRevenue: state.orders.reduce((sum, o) => sum + o.total, 0)
}))

const statusFlow = ['处理中', '已发货', '已完成']

export function useStore() {
  // 用户操作
  function addUser(user) { state.users.push({ ...user, id: state.nextId.user++ }) }
  function updateUser(id, data) { const i = state.users.findIndex(u => u.id === id); if (i > -1) Object.assign(state.users[i], data) }
  function deleteUser(id) { state.users = state.users.filter(u => u.id !== id) }

  // 商品操作
  function addProduct(product) { state.products.push({ ...product, id: state.nextId.product++ }) }
  function updateProduct(id, data) { const i = state.products.findIndex(p => p.id === id); if (i > -1) Object.assign(state.products[i], data) }
  function deleteProduct(id) { state.products = state.products.filter(p => p.id !== id) }

  // 订单操作
  function updateOrderStatus(id) {
    const order = state.orders.find(o => o.id === id)
    if (order) {
      const idx = statusFlow.indexOf(order.status)
      if (idx < statusFlow.length - 1) order.status = statusFlow[idx + 1]
    }
  }
  function deleteOrder(id) { state.orders = state.orders.filter(o => o.id !== id) }

  return { state, stats, addUser, updateUser, deleteUser, addProduct, updateProduct, deleteProduct, updateOrderStatus, deleteOrder }
}
