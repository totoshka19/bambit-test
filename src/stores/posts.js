import { defineStore } from 'pinia'
import { fetchPosts as apiFetchPosts } from '@/services/api'
import { useUsersStore } from './users'

export const usePostsStore = defineStore('posts', {
  // 1. STATE
  state: () => ({
    posts: [],
    isLoading: false,
    error: null,
    sortColumn: 'id',
    sortDirection: 'asc',
    searchQuery: '',
  }),

  // 2. GETTERS
  getters: {
    totalPosts: (state) => state.posts.length,
    // --- GETTER ДЛЯ ОТСОРТИРОВАННЫХ ПОСТОВ ---
    /**
     * Возвращает отсортированный массив постов.
     * @returns {Array}
     */
    sortedPosts(state) {
      // Создаем копию, чтобы не мутировать исходный массив
      const sorted = [...state.posts]

      if (!state.sortColumn) {
        return sorted
      }

      // Получаем доступ к usersStore внутри геттера
      const usersStore = useUsersStore()

      sorted.sort((a, b) => {
        let valA = a[state.sortColumn]
        let valB = b[state.sortColumn]

        // Особая логика для сортировки по автору (userId -> email)
        if (state.sortColumn === 'userId') {
          const userA = usersStore.getUserById(a.userId)
          const userB = usersStore.getUserById(b.userId)
          valA = userA ? userA.email.toLowerCase() : ''
          valB = userB ? userB.email.toLowerCase() : ''
        }

        // Приводим строки к нижнему регистру для корректной сортировки
        if (typeof valA === 'string') valA = valA.toLowerCase()
        if (typeof valB === 'string') valB = valB.toLowerCase()

        // Логика сравнения
        if (valA < valB) {
          return state.sortDirection === 'asc' ? -1 : 1
        }
        if (valA > valB) {
          return state.sortDirection === 'asc' ? 1 : -1
        }
        return 0
      })

      return sorted
    },
  },

  // 3. ACTIONS
  actions: {
    async fetchPosts(searchQuery = '') {
      this.isLoading = true
      this.error = null
      this.searchQuery = searchQuery
      try {
        const data = await apiFetchPosts(searchQuery)
        this.posts = data
        // Сбрасываем сортировку при новой загрузке
        this.sortColumn = 'id'
        this.sortDirection = 'asc'
      } catch (error) {
        this.error = error
      } finally {
        this.isLoading = false
      }
    },

    // --- ACTION ДЛЯ СОРТИРОВКИ ---
    /**
     * Устанавливает параметры сортировки.
     * @param {string} column - Ключ столбца для сортировки.
     */
    sortBy(column) {
      // Если кликнули по тому же столбцу, меняем направление
      if (this.sortColumn === column) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc'
      } else {
        // Если кликнули по новому столбцу, устанавливаем его и направление 'asc'
        this.sortColumn = column
        this.sortDirection = 'asc'
      }
    },
  },
})
