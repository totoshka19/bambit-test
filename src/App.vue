<template>
  <div
    class="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300"
  >
    <header class="bg-white dark:bg-slate-800 shadow-md p-4">
      <h1
        class="text-2xl font-bold text-center text-emerald-600 dark:text-emerald-400"
      >
        Bambit Test Project
      </h1>
    </header>

    <main class="container mx-auto p-4 md:p-8">
      <div
        v-if="postsStore.isLoading || usersStore.isLoading"
        class="text-center"
      >
        <p class="text-lg animate-pulse">Загрузка данных...</p>
      </div>

      <div
        v-else-if="postsStore.error || usersStore.error"
        class="text-center text-red-500"
      >
        <p>Не удалось загрузить данные. Пожалуйста, попробуйте позже.</p>
        <p class="text-sm mt-2">{{ postsStore.error || usersStore.error }}</p>
      </div>

      <div v-else>
        <h2 class="text-xl mb-4">Данные загружены!</h2>
        <p>Постов: {{ postsStore.totalPosts }}</p>
        <p>Пользователей: {{ usersStore.users.length }}</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { usePostsStore } from '@/stores/posts'
import { useUsersStore } from '@/stores/users'

const postsStore = usePostsStore()
const usersStore = useUsersStore()

onMounted(() => {
  postsStore.fetchPosts()
  usersStore.fetchUsers()
})
</script>
