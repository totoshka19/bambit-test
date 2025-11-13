<template>
  <header class="bg-white dark:bg-slate-800 shadow-md p-4">
    <div class="container mx-auto flex justify-center items-center relative">
      <form @submit.prevent="handleSearch" class="flex gap-2 w-full max-w-md">
        <div class="relative w-full">
          <input
            v-model="localSearchQuery"
            type="text"
            placeholder="Поиск по заголовку..."
            class="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white pr-10"
          />
          <button
            v-if="localSearchQuery"
            @click="clearSearch"
            type="button"
            class="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-5 h-5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <button
          type="submit"
          :disabled="postsStore.isLoading"
          class="px-4 py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 transition-colors disabled:bg-orange-300 disabled:cursor-not-allowed flex items-center justify-center w-32"
        >
          <svg
            v-if="postsStore.isLoading"
            class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span v-else>Поиск</span>
        </button>
      </form>
      <div class="absolute right-0">
        <ThemeSwitcher />
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { usePostsStore } from '@/stores/posts'
import ThemeSwitcher from './ThemeSwitcher.vue'

const postsStore = usePostsStore()
const localSearchQuery = ref('')

const handleSearch = () => {
  postsStore.fetchPosts(localSearchQuery.value)
}

const clearSearch = () => {
  localSearchQuery.value = ''
  handleSearch()
}
</script>
