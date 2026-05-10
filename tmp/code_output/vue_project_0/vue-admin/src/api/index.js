const mockUsers = [
  { id: 1, name: '张伟', email: 'zhangwei@example.com', phone: '13800001111', company: '云创科技', status: '活跃' },
  { id: 2, name: '李娜', email: 'lina@example.com', phone: '13800002222', company: '智联数据', status: '活跃' },
  { id: 3, name: '王强', email: 'wangqiang@example.com', phone: '13800003333', company: '未来网络', status: '忙碌' },
  { id: 4, name: '赵敏', email: 'zhaomin@example.com', phone: '13800004444', company: '星辰软件', status: '离线' },
  { id: 5, name: '刘洋', email: 'liuyang@example.com', phone: '13800005555', company: '云创科技', status: '活跃' },
  { id: 6, name: '陈雪', email: 'chenxue@example.com', phone: '13800006666', company: '数字未来', status: '活跃' },
  { id: 7, name: '孙磊', email: 'sunlei@example.com', phone: '13800007777', company: '智联数据', status: '忙碌' },
  { id: 8, name: '周婷', email: 'zhouting@example.com', phone: '13800008888', company: '未来网络', status: '离线' },
  { id: 9, name: '吴昊', email: 'wuhao@example.com', phone: '13800009999', company: '星辰软件', status: '活跃' },
  { id: 10, name: '郑雨', email: 'zhengyu@example.com', phone: '13800001000', company: '云创科技', status: '忙碌' }
]

const dashboardData = {
  totalUsers: 128,
  totalPosts: 456,
  totalTodos: 892,
  completedTodos: 573,
  postsByUser: [
    { name: '张伟', count: 86 },
    { name: '李娜', count: 72 },
    { name: '王强', count: 65 },
    { name: '赵敏', count: 54 },
    { name: '刘洋', count: 42 }
  ]
}

export function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockUsers), 300)
  })
}

export function getDashboardData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(dashboardData), 300)
  })
}
