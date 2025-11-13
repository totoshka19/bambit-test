import { defineStore } from 'pinia'
import { fetchUsers as apiFetchUsers } from '@/services/api'

const VIEWED_USERS_STORAGE_KEY = 'viewed_users'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [],
    isLoading: false,
    error: null,
    viewedUserIds: [],
  }),

  getters: {
    getUserById: (state) => (userId) => state.users.find((user) => user.id === userId),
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

    /**
     * Сохраняет текущий список ID просмотренных пользователей в localStorage.
     */
    saveViewedUsersToStorage() {
      localStorage.setItem(VIEWED_USERS_STORAGE_KEY, JSON.stringify(this.viewedUserIds))
    },

    /**
     * Загружает список ID просмотренных пользователей из localStorage при инициализации приложения.
     * Это позволяет сохранять состояние "просмотрено" между сессиями.
     */
    loadViewedUsersFromStorage() {
      const viewed = localStorage.getItem(VIEWED_USERS_STORAGE_KEY)
      if (viewed) {
        try {
          const parsed = JSON.parse(viewed)
          if (Array.isArray(parsed)) {
            this.viewedUserIds = parsed
          } else {
            this.viewedUserIds = []
          }
        } catch {
          this.viewedUserIds = []
        }
      }
    },
  },
})
