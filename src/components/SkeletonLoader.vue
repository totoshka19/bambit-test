<script setup>
import {
  TABLE_MAX_WIDTH_PX,
  TABLE_MAX_HEIGHT_PX,
  POSTS_PER_PAGE,
} from '@/utils/constants'

// Пропс, чтобы можно было контролировать количество строк скелетона
defineProps({
  rows: {
    type: Number,
    default: POSTS_PER_PAGE,
  },
})
</script>

<template>
  <div
    class="mx-auto overflow-hidden rounded-lg shadow-lg border border-slate-200 dark:border-slate-700"
    :style="{
      maxWidth: `${TABLE_MAX_WIDTH_PX}px`,
      maxHeight: `${TABLE_MAX_HEIGHT_PX}px`,
    }"
  >
    <!-- Используем `animate-pulse` для создания эффекта пульсации -->
    <div class="animate-pulse p-4 space-y-4">
      <!-- Имитируем несколько строк таблицы -->
      <div v-for="n in rows" :key="n" class="flex gap-4">
        <!-- Каждая строка содержит несколько "ячеек" разной ширины для реалистичности -->
        <div class="h-4 bg-slate-200 dark:bg-slate-700 rounded w-[15%]"></div>
        <div class="h-4 bg-slate-200 dark:bg-slate-700 rounded w-[30%]"></div>
        <div class="h-4 bg-slate-200 dark:bg-slate-700 rounded w-[25%]"></div>
        <div class="h-4 bg-slate-200 dark:bg-slate-700 rounded w-[30%]"></div>
      </div>
    </div>
  </div>
</template>
