import { ref } from 'vue'

const THEME_STORAGE_KEY = 'app_theme'

export const isDarkMode = ref(false)

/**
 * Composable для управления темой приложения (светлая/темная).
 */
export function useTheme() {
  /**
   * Применяет тему к документу, добавляя или удаляя класс 'dark'.
   */
  const applyTheme = () => {
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  /**
   * Сохраняет текущую тему в localStorage.
   */
  const saveThemeToStorage = () => {
    localStorage.setItem(THEME_STORAGE_KEY, isDarkMode.value ? 'dark' : 'light')
  }

  /**
   * Переключает тему и сохраняет выбор.
   */
  const toggleTheme = () => {
    isDarkMode.value = !isDarkMode.value
    applyTheme()
    saveThemeToStorage()
  }

  /**
   * Инициализирует тему при запуске приложения.
   * Проверяет системные настройки пользователя и сохраненное значение в localStorage.
   */
  const initTheme = () => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)

    if (savedTheme) {
      isDarkMode.value = savedTheme === 'dark'
    } else {
      isDarkMode.value = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches
    }
    applyTheme()
  }

  return {
    isDarkMode,
    toggleTheme,
    initTheme,
  }
}
