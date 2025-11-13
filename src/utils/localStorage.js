/**
 * Безопасно получает и парсит JSON из localStorage.
 * @param {string} key - Ключ в localStorage.
 * @param {any} defaultValue - Значение по умолчанию, если ключ не найден или данные некорректны.
 * @returns {any} Распарсенные данные или значение по умолчанию.
 */
export function getFromLocalStorage(key, defaultValue = null) {
  const value = localStorage.getItem(key)
  if (value) {
    try {
      return JSON.parse(value)
    } catch {
      // Если данные повреждены, возвращаем значение по умолчанию
      return defaultValue
    }
  }
  return defaultValue
}

/**
 * Безопасно сохраняет значение в localStorage, преобразуя его в JSON.
 * @param {string} key - Ключ в localStorage.
 * @param {any} value - Значение для сохранения.
 */
export function saveToLocalStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}
