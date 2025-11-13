<template>
  <div
    class="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300"
  >
    <TheHeader class="mb-8" />

    <main class="container mx-auto px-4">
      <div
        v-if="postsStore.isLoading && !postsStore.posts.length"
        class="text-center"
      >
        <p class="text-lg animate-pulse">Загрузка данных...</p>
      </div>

      <div
        v-else-if="postsStore.error || usersStore.error"
        class="text-center text-red-500"
      >
        <p>Не удалось загрузить данные. Пожалуйста, попробуйте позже.</p>
        <p class="text-sm mt-2">
          {{ postsStore.error?.message || usersStore.error?.message }}
        </p>
      </div>

      <div v-else>
        <PostsTable />
      </div>
    </main>
  </div>

  <UserCardModal />
</template>

<script setup>
import { onMounted } from 'vue'
import { usePostsStore } from '@/stores/posts'
import { useUsersStore } from '@/stores/users'
import TheHeader from '@/components/TheHeader.vue'
import PostsTable from '@/components/PostsTable.vue'
import UserCardModal from '@/components/UserCardModal.vue'

const postsStore = usePostsStore()
const usersStore = useUsersStore()

onMounted(() => {
  postsStore.fetchPosts()
  usersStore.fetchUsers()
  usersStore.loadViewedUsersFromStorage()
})
</script>
