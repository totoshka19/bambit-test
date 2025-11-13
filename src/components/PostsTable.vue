<template>
  <div
    class="max-w-[600px] max-h-[600px] mx-auto overflow-auto rounded-lg shadow-lg border border-slate-200 dark:border-slate-700"
  >
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead
        class="text-xs text-gray-700 uppercase bg-slate-50 dark:bg-slate-800 dark:text-gray-400 sticky top-0 z-10"
      >
        <tr>
          <th scope="col" class="px-4 py-3 w-1/12">ID</th>
          <th scope="col" class="px-4 py-3 w-4/12">Заголовок</th>
          <th scope="col" class="px-4 py-3 w-3/12">Автор</th>
          <th scope="col" class="px-4 py-3 w-4/12">Контент</th>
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
          <td
            class="px-4 py-2 max-w-0 truncate"
            :title="getUserEmail(post.userId)"
          >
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

// Для начала отображаем все посты.
const displayedPosts = computed(() => postsStore.posts)

const getUserEmail = (userId) => {
  const user = usersStore.getUserById(userId)
  return user ? user.email : 'Unknown User'
}
</script>
