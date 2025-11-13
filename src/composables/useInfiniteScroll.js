import { onMounted, onUnmounted } from 'vue'
import { INFINITE_SCROLL_THRESHOLD } from '@/utils/constants'

/**
 * Composable для реализации infinite scroll.
 * @param {import('vue').Ref<HTMLElement>} scrollComponent - Ref на скроллящийся элемент.
 * @param {Function} callback - Функция, которая будет вызвана при достижении конца скролла.
 */
export function useInfiniteScroll(scrollComponent, callback) {
  const handleScroll = () => {
    if (!scrollComponent.value) return

    const { scrollTop, scrollHeight, clientHeight } = scrollComponent.value

    // Вызываем callback, если пользователь доскроллил до 85% контейнера
    if (scrollTop + clientHeight >= scrollHeight * INFINITE_SCROLL_THRESHOLD) {
      callback()
    }
  }

  onMounted(() => {
    if (scrollComponent.value) {
      scrollComponent.value.addEventListener('scroll', handleScroll)
    }
  })

  onUnmounted(() => {
    if (scrollComponent.value) {
      scrollComponent.value.removeEventListener('scroll', handleScroll)
    }
  })
}
