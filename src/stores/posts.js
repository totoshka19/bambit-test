import { defineStore } from 'pinia'
import { fetchPosts } from '@/services/api'

export const usePostsStore = defineStore('posts', {
  // 1. STATE
  state: () => ({
    posts: [],
    isLoading: false,
    error: null,
  }),

  // 2. GETTERS
  getters: {
    totalPosts: (state) => state.posts.length,
  },

  // 3. ACTIONS
  actions: {
    async fetchPosts(searchQuery = '') {
      this.isLoading = true
      this.error = null

      try {
        const data = await fetchPosts(searchQuery)
        this.posts = data
      } catch (error) {
        console.error('Failed to fetch posts:', error)
        this.error = error
      } finally {
        this.isLoading = false
      }
    },
  },
})
