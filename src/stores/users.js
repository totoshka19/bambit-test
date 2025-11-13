import { defineStore } from 'pinia'
import { fetchUsers as apiFetchUsers } from '@/services/api'
import { getFromLocalStorage, saveToLocalStorage } from '@/utils/localStorage'

const VIEWED_USERS_STORAGE_KEY = 'viewed_users'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [],
    isLoading: false,
    error: null,
    viewedUserIds: [],
  }),

  getters: {
    getUserById: (state) => (userId) =>
      state.users.find((user) => user.id === userId),
    isUserViewed: (state) => (userId) => state.viewedUserIds.includes(userId),
  },

  actions: {
    async fetchUsers() {
      this.isLoading = true
      this.error = null
      try {
        const data = await apiFetchUsers()
        this.users = data
      } catch (error) {
        this.error = error
      } finally {
        this.isLoading = false
      }
    },

    /**
     * Помечает пользователя как просмотренного.
     * Добавляет ID в массив `viewedUserIds`, если его там еще нет, и сохраняет в localStorage.
     * @param {number} userId - ID пользователя, которого нужно пометить.
     */
    markUserAsViewed(userId) {
      if (!this.viewedUserIds.includes(userId)) {
        this.viewedUserIds.push(userId)
        this.saveViewedUsersToStorage()
      }
    },

    saveViewedUsersToStorage() {
      saveToLocalStorage(VIEWED_USERS_STORAGE_KEY, this.viewedUserIds)
    },

    loadViewedUsersFromStorage() {
      const viewed = getFromLocalStorage(VIEWED_USERS_STORAGE_KEY, [])
      if (Array.isArray(viewed)) {
        this.viewedUserIds = viewed
      }
    },
  },
})
