import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    message: null,
    type: null, // success | error
  }),

  actions: {
    show(message, type = 'success') {
      this.message = message
      this.type = type
      setTimeout(() => this.clear(), 3000)
    },

    clear() {
      this.message = null
      this.type = null
    },
  },
})
