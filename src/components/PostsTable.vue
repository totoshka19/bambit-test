<template>
  <div class="max-w-[600px] max-h-[600px] mx-auto overflow-auto rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-slate-50 dark:bg-slate-800 dark:text-gray-400 sticky top-0 z-10">
        <tr>
          <!-- Заголовок ID -->
          <th scope="col" class="px-4 py-3 w-1/12 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" @click="handleSort('id')">
            <div class="flex items-center justify-between w-full">
              <span>ID</span>
              <span v-if="postsStore.sortColumn === 'id'">
                <svg v-if="postsStore.sortDirection === 'asc'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" /></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
              </span>
            </div>
          </th>

          <!-- Заголовок Title -->
          <th scope="col" class="px-4 py-3 w-4/12 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" @click="handleSort('title')">
            <div class="flex items-center justify-between w-full">
              <span>Заголовок</span>
              <span v-if="postsStore.sortColumn === 'title'">
                <svg v-if="postsStore.sortDirection === 'asc'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" /></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
              </span>
            </div>
          </th>

          <!-- Заголовок Author -->
          <th scope="col" class="px-4 py-3 w-3/12 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" @click="handleSort('userId')">
            <div class="flex items-center justify-between w-full">
              <span>Автор</span>
              <span v-if="postsStore.sortColumn === 'userId'">
                <svg v-if="postsStore.sortDirection === 'asc'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" /></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
              </span>
            </div>
          </th>

          <!-- Заголовок Body -->
          <th scope="col" class="px-4 py-3 w-4/12 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" @click="handleSort('body')">
            <div class="flex items-center justify-between w-full">
              <span>Контент</span>
              <span v-if="postsStore.sortColumn === 'body'">
                <svg v-if="postsStore.sortDirection === 'asc'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" /></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
              </span>
            </div>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="post in displayedPosts"
          :key="post.id"
          class="bg-white dark:bg-slate-900 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <td class="px-4 py-2 font-medium text-gray-900 dark:text-white">
            {{ post.id }}
          </td>
          <td class="px-4 py-2 max-w-0 truncate" :title="post.title">
            {{ post.title }}
          </td>
          <td class="px-4 py-2 max-w-0 truncate" :title="getUserEmail(post.userId)">
            {{ getUserEmail(post.userId) }}
          </td>
          <td class="px-4 py-2 max-w-0 truncate" :title="post.body">
            {{ post.body }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePostsStore } from '@/stores/posts'
import { useUsersStore } from '@/stores/users'

const postsStore = usePostsStore()
const usersStore = useUsersStore()

// --- Используем геттер `srtedPosts` ---
const displayedPosts = computed(() => postsStore.sortedPosts)

const getUserEmail = (userId) => {
  const user = usersStore.getUserById(userId)
  return user ? user.email : 'Unknown User'
}

// --- Обработчик клика на заголовок ---
const handleSort = (column) => {
  postsStore.sortBy(column)
}
</script>
