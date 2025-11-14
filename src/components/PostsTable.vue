<template>
  <div
    ref="tableContainer"
    class="mx-auto overflow-y-auto overflow-x-hidden relative rounded-lg shadow-lg border border-slate-200 dark:border-slate-700"
    :style="{
      maxWidth: `${TABLE_MAX_WIDTH_PX}px`,
      maxHeight: `${TABLE_MAX_HEIGHT_PX}px`,
    }"
  >
    <table
      class="w-full table-fixed text-sm text-left text-gray-500 dark:text-gray-400"
    >
      <thead
        class="text-xs text-gray-700 uppercase bg-slate-50 dark:bg-slate-800 dark:text-gray-400 sticky top-0 z-10"
      >
        <tr>
          <th
            v-for="header in [
              { key: 'id', label: 'ID', width: 'w-[12%]' },
              { key: 'title', label: 'Заголовок', width: 'w-[28%]' },
              { key: 'userId', label: 'Автор', width: 'w-[30%]' },
              { key: 'body', label: 'Контент', width: 'w-[30%]' },
            ]"
            :key="header.key"
            scope="col"
            :class="[
              header.width,
              'px-4 py-3 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors',
            ]"
            @click="handleSort(header.key)"
          >
            <div class="flex items-center justify-between w-full">
              <span>{{ header.label }}</span>
              <SortIcon
                v-if="postsStore.sortColumn === header.key"
                :direction="postsStore.sortDirection"
              />
            </div>
          </th>
        </tr>
      </thead>

      <TransitionGroup name="list" tag="tbody">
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
            class="px-4 py-2 max-w-0 truncate cursor-pointer hover:underline"
            :class="{
              'text-emerald-600 dark:text-emerald-400 font-semibold':
                usersStore.isUserViewed(post.userId),
            }"
            :title="getUserEmail(post.userId)"
            @click="openUserModal(post.userId)"
          >
            {{ getUserEmail(post.userId) }}
          </td>
          <td class="px-4 py-2 max-w-0 truncate" :title="post.body">
            {{ post.body }}
          </td>
        </tr>
      </TransitionGroup>
    </table>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { usePostsStore } from '@/stores/posts'
import { useUsersStore } from '@/stores/users'
import SortIcon from './icons/SortIcon.vue'
import { useInfiniteScroll } from '@/composables/useInfiniteScroll'
import { useModalStore } from '@/stores/modal'
import { TABLE_MAX_WIDTH_PX, TABLE_MAX_HEIGHT_PX } from '@/utils/constants'

const postsStore = usePostsStore()
const usersStore = useUsersStore()
const modalStore = useModalStore()

const openUserModal = (userId) => {
  modalStore.openModal(userId)
}

// --- Используем геттер `paginatedPosts` ---
const displayedPosts = computed(() => postsStore.paginatedPosts)

const tableContainer = ref(null)

const loadMore = () => {
  // Загружаем еще, только если нет текущей загрузки и есть что загружать
  if (!postsStore.isLoading && postsStore.hasMorePosts) {
    postsStore.loadMorePosts()
  }
}

useInfiniteScroll(tableContainer, loadMore)

const getUserEmail = (userId) => {
  const user = usersStore.getUserById(userId)
  return user ? user.email : 'Unknown User'
}

// --- Обработчик клика на заголовок ---
const handleSort = (column) => {
  postsStore.sortBy(column)
}
</script>

<style scoped>
/* 1. Анимация появления и исчезновения */
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

/* 2. Анимация перемещения (сортировки) */
.list-move {
  transition: transform 0.8s ease;
}

/* 3. Обеспечение плавности при удалении */
.list-leave-active {
  position: absolute;
}
</style>
