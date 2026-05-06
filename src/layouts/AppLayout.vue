<template>
  <div v-if="checking" class="h-screen flex items-center justify-center bg-slate-950 text-white">
    Checking authentication...
  </div>
  <div v-else class="flex h-screen bg-slate-950 text-white">
    <Sidebar :current-filter="currentFilter" @filter-change="currentFilter = $event" />
    <main class="flex-1 w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-6 py-10">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { RouterView } from 'vue-router'
import Sidebar from '../components/Sidebar.vue'
import { useAuthStore } from '../stores/auth'
import type { FilterType } from '../types'

const currentFilter = ref<FilterType>('all')
const checking = ref(true)
const router = useRouter()
const authStore = useAuthStore()

onMounted(async () => {
  const token = localStorage.getItem('authToken')
  if (!token) {
    router.push('/login')
    return
  }
  await authStore.loadUser()
  if (!authStore.user) {
    localStorage.removeItem('authToken')
    router.push('/login')
  }
  checking.value = false
})
</script>
