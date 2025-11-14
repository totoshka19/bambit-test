import { defineStore } from 'pinia'
import { fetchPosts as apiFetchPosts } from '@/services/api'
import { useUsersStore } from './users'
import { POSTS_PER_PAGE } from '@/utils/constants'
import { useErrorStore } from './error'

export const usePostsStore = defineStore('posts', {
  state: () => ({
    posts: [],
    isLoading: false,
    searchQuery: '',
    sortColumn: 'id',
    sortDirection: 'asc',
    itemsPerPage: POSTS_PER_PAGE,
    currentPage: 1,
  }),

  getters: {
    /**
     * Возвращает отсортированный массив всех постов.
     * @returns {Array}
     */
    sortedPosts(state) {
      const sorted = [...state.posts]

      if (!state.sortColumn) {
        return sorted
      }

      const usersStore = useUsersStore()

      sorted.sort((a, b) => {
        let valA = a[state.sortColumn]
        let valB = b[state.sortColumn]

        if (state.sortColumn === 'userId') {
          const userA = usersStore.getUserById(a.userId)
          const userB = usersStore.getUserById(b.userId)
          valA = userA ? userA.email.toLowerCase() : ''
          valB = userB ? userB.email.toLowerCase() : ''
        }

        if (typeof valA === 'string') valA = valA.toLowerCase()
        if (typeof valB === 'string') valB = valB.toLowerCase()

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

    /**
     * Возвращает порцию отсортированных постов для отображения.
     * @returns {Array}
     */
    paginatedPosts() {
      const end = this.currentPage * this.itemsPerPage
      return this.sortedPosts.slice(0, end)
    },

    /**
     * Проверяет, есть ли еще посты для загрузки.
     * @returns {boolean}
     */
    hasMorePosts() {
      return this.paginatedPosts.length < this.sortedPosts.length
    },
  },

  actions: {
    async fetchPosts(searchQuery = '') {
      this.isLoading = true
      this.searchQuery = searchQuery
      try {
        const data = await apiFetchPosts(searchQuery)
        this.posts = data
        // Сбрасываем пагинацию и сортировку при новом поиске/загрузке
        this.currentPage = 1
        this.sortColumn = 'id'
        this.sortDirection = 'asc'
      } catch {
        const errorStore = useErrorStore()
        errorStore.addError('Не удалось загрузить посты.')
      } finally {
        this.isLoading = false
      }
    },

    sortBy(column) {
      if (this.sortColumn === column) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc'
      } else {
        this.sortColumn = column
        this.sortDirection = 'asc'
      }
      // Сбрасываем пагинацию до первой страницы после сортировки
      this.currentPage = 1
    },

    loadMorePosts() {
      if (this.hasMorePosts) {
        this.currentPage++
      }
    },
  },
})
