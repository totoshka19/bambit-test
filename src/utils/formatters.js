/**
 * Форматирует объект адреса в одну строку.
 * @param {object | undefined | null} address - Объект адреса с полями street, suite, city.
 * @returns {string} Отформатированная строка адреса.
 */
export function formatAddress(address) {
  if (!address) return 'Адрес не указан'
  const { street, suite, city } = address
  // Фильтруем пустые значения и объединяем через запятую
  return [street, suite, city].filter(Boolean).join(', ')
}

/**
 * Преобразует веб-сайт в безопасный URL для тега <a>.
 * Добавляет протокол http, если он отсутствует.
 * @param {string | undefined | null} website - Строка с веб-сайтом.
 * @returns {string} Корректный URL.
 */
export function formatWebsiteURL(website) {
  if (!website) return '#'
  // Добавляем `https://` для корректной работы ссылки
  if (website.startsWith('http://') || website.startsWith('https://')) {
    return website
  }
  return `https://${website}`
}
