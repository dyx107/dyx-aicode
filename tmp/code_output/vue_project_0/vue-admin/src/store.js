import { reactive } from 'vue'
import { fetchUsers as apiFetchUsers } from '@/api/index.js'

export function createStore() {
  const state = reactive({
    users: []
  })

  const actions = {
    async fetchUsers() {
      const data = await apiFetchUsers()
      state.users = data
    }
  }

  return { state, actions }
}
