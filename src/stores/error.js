import { defineStore } from 'pinia'

const DEBOUNCE_DELAY = 50 // 50 миллисекунд для группировки

export const useErrorStore = defineStore('error', {
  state: () => ({
    errors: [],
    messageQueue: [],
    debounceTimer: null,
  }),
  actions: {
    /**
     * Внутренний метод для фактического отображения ошибки.
     * @param {string} message
     */
    _displayError(message) {
      const id = Date.now() + Math.random()
      this.errors.push({ id, message })

      setTimeout(() => {
        this.removeError(id)
      }, 5000)
    },

    /**
     * Добавляет сообщение в очередь и запускает/перезапускает таймер.
     * @param {string} message
     */
    addError(message) {
      // Добавляем сообщение во временную очередь
      this.messageQueue.push(message)

      // Сбрасываем предыдущий таймер, если он был
      clearTimeout(this.debounceTimer)

      // Устанавливаем новый таймер
      this.debounceTimer = setTimeout(() => {
        if (this.messageQueue.length === 0) {
          return
        }

        // Если в очереди накопилось несколько ошибок, показываем общее сообщение
        const finalMessage =
          this.messageQueue.length > 1
            ? 'Произошла ошибка при загрузке данных.'
            : this.messageQueue[0]

        this._displayError(finalMessage)

        this.messageQueue = []
      }, DEBOUNCE_DELAY)
    },

    /**
     * Удаляет ошибку из списка по ее ID.
     * @param {number} id
     */
    removeError(id) {
      this.errors = this.errors.filter((error) => error.id !== id)
    },
  },
})
