<template>
  <Teleport to="body">
    <div
      class="fixed bottom-4 right-4 z-[100] w-full max-w-sm space-y-3"
      aria-live="assertive"
    >
      <TransitionGroup name="toast" tag="div">
        <div
          v-for="error in errorStore.errors"
          :key="error.id"
          class="flex items-center justify-between p-4 bg-red-500 text-white rounded-lg shadow-lg"
        >
          <span class="font-medium">{{ error.message }}</span>
          <button
            @click="errorStore.removeError(error.id)"
            class="ml-4 p-1 rounded-full hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Закрыть уведомление"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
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
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useErrorStore } from '@/stores/error'

const errorStore = useErrorStore()
</script>

<style scoped>
/* Стили для анимации появления и исчезновения */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.5s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
.toast-move {
  transition: transform 0.3s ease;
}
</style>
