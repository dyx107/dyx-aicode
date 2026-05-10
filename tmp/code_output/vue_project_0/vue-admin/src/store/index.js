import { reactive } from 'vue'
import { getUsers, getDashboardData } from '@/api'

export function createStore() {
  const state = reactive({
    users: [],
    dashboardData: null
  })

  const actions = {
    async fetchUsers() {
      try {
        state.users = await getUsers()
      } catch (e) {
        console.error('获取用户失败', e)
      }
    },
    async fetchDashboardData() {
      try {
        state.dashboardData = await getDashboardData()
      } catch (e) {
        console.error('获取数据失败', e)
      }
    }
  }

  return { state, actions }
}
