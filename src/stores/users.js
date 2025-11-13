import { defineStore } from 'pinia'
import { fetchUsers } from '@/services/api'

export const useUsersStore = defineStore('users', {
  // 1. STATE: Определяем состояние
  state: () => ({
    users: [],
    isLoading: false,
    error: null,
  }),

  // 2. GETTERS: "Вычисляемые свойства" для нашего состояния
  getters: {
    getUserById: (state) => {
      return (userId) => state.users.find((user) => user.id === userId)
    },
  },

  // 3. ACTIONS: Методы для изменения состояния
  actions: {
    async fetchUsers() {
      this.isLoading = true
      this.error = null

      try {
        const data = await fetchUsers()
        this.users = data
      } catch (error) {
        this.error = error
      } finally {
        this.isLoading = false
      }
    },
  },
})
