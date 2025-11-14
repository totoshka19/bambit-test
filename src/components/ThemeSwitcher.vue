<template>
  <button
    @click="toggleTheme"
    class="p-2 rounded-full text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
    :aria-label="isDarkMode ? 'Включить светлую тему' : 'Включить темную тему'"
  >
    <!-- Используем компоненты иконок -->
    <SunIcon v-if="isDarkMode" />
    <MoonIcon v-else />
  </button>
</template>

<script setup>
import { useTheme, isDarkMode } from '@/composables/useTheme'
import SunIcon from './icons/SunIcon.vue'
import MoonIcon from './icons/MoonIcon.vue'

const { toggleTheme } = useTheme()
</script>
