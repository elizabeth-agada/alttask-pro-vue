import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User } from '../types'
import { fetchCurrentUser } from '../api/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const loading = ref(false)

  const loadUser = async () => {
    loading.value = true
    user.value = await fetchCurrentUser()
    loading.value = false
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    user.value = null
  }

  return { user, loading, loadUser, logout }
})
