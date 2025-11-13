import { defineStore } from 'pinia'
import { useUsersStore } from './users'

export const useModalStore = defineStore('modal', {
  state: () => ({
    isOpen: false,
    userId: null,
  }),
  actions: {
    openModal(userId) {
      this.userId = userId
      this.isOpen = true

      // Помечаем пользователя как просмотренного
      const usersStore = useUsersStore()
      usersStore.markUserAsViewed(userId)
    },
    closeModal() {
      this.isOpen = false
      this.userId = null
    },
  },
})
