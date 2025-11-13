<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="modalStore.isOpen"
        class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
        @click.self="modalStore.closeModal()"
      >
        <!-- @click.self - сработает только при клике на сам фон (backdrop), но не на дочерние элементы -->
        <div
          class="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md text-slate-800 dark:text-slate-200"
        >
          <h2
            class="text-2xl font-bold mb-4 text-emerald-600 dark:text-emerald-400"
          >
            Карточка пользователя
          </h2>

          <div v-if="selectedUser" class="space-y-3">
            <p>
              <strong>Имя: </strong> {{ selectedUser.name || 'Не указано' }}
            </p>
            <p>
              <strong>Логин: </strong>
              {{ selectedUser.username || 'Не указан' }}
            </p>
            <p>
              <strong>Email: </strong> {{ selectedUser.email || 'Не указан' }}
            </p>
            <p>
              <strong>Телефон: </strong> {{ selectedUser.phone || 'Не указан' }}
            </p>
            <p>
              <strong>Веб-сайт: </strong>
              <a
                :href="websiteUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-orange-500 hover:underline"
              >
                {{ selectedUser.website || 'Не указан' }}
              </a>
            </p>
            <p>
              <strong>Компания:</strong>
              {{ selectedUser.company?.name || 'Не указана' }}
            </p>
            <p><strong>Адрес:</strong> {{ formattedAddress }}</p>
          </div>

          <div v-else>
            <p>Не удалось найти информацию о пользователе.</p>
          </div>

          <button
            @click="modalStore.closeModal()"
            class="mt-6 w-full px-4 py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 transition-colors"
          >
            Закрыть
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useModalStore } from '@/stores/modal'
import { useUsersStore } from '@/stores/users'
import { formatAddress, formatWebsiteURL } from '@/utils/formatters.js'

const modalStore = useModalStore()
const usersStore = useUsersStore()

const selectedUser = computed(() => {
  return modalStore.userId ? usersStore.getUserById(modalStore.userId) : null
})

const formattedAddress = computed(() => {
  return formatAddress(selectedUser.value?.address)
})

const websiteUrl = computed(() => {
  return formatWebsiteURL(selectedUser.value?.website)
})

const handleKeydown = (event) => {
  // Если нажата клавиша Escape и модальное окно открыто
  if (event.key === 'Escape' && modalStore.isOpen) {
    modalStore.closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
