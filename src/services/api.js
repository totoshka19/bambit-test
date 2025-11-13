const BASE_URL = 'https://jsonplaceholder.typicode.com'

/**
 * Обрабатывает ответ от fetch API.
 * В случае ошибки (статус не 2xx) выбрасывает исключение.
 * @param {Response} response - Объект ответа от fetch.
 * @returns {Promise<any>} - Promise, который разрешается в JSON-данные.
 */
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(
      `API Error: ${response.status} ${response.statusText}. Details: ${errorText}`
    )
  }
  return response.json()
}

/**
 * Загружает посты с сервера.
 * Поддерживает фильтрацию по заголовку (title_like).
 * @param {string} [searchQuery=''] - Строка для поиска в заголовках постов.
 * @returns {Promise<Array>} - Promise с массивом постов.
 */
export const fetchPosts = async (searchQuery = '') => {
  try {
    const url = searchQuery
      ? `${BASE_URL}/posts?title_like=${encodeURIComponent(searchQuery)}`
      : `${BASE_URL}/posts`

    const response = await fetch(url)
    return handleResponse(response)
  } catch (error) {
    throw error
  }
}

/**
 * Загружает всех пользователей с сервера.
 * @returns {Promise<Array>} - Promise с массивом пользователей.
 */
export const fetchUsers = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users`)
    return handleResponse(response)
  } catch (error) {
    throw error
  }
}
