import { defineStore } from 'pinia'
import api from '../services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user') || 'null'),
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    role: (state) => state.user?.role || null, // admin | user | null
  },

  actions: {
    async login(credentials) {
      const { data } = await api.post('/login', credentials)
      this.token = data.access_token
      localStorage.setItem('token', data.access_token)
      await this.fetchUser()
    },

    async fetchUser() {
      if (!this.token) return
      try {
        const { data } = await api.get('/profile')
        this.user = data.user
        localStorage.setItem('user', JSON.stringify(this.user))
      } catch (err) {
        console.error('fetchUser failed', err)
        this.logout()
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
  },
})
