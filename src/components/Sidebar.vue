<template>
  <!-- Mobile Toggle -->
  <button
    @click="isOpen = !isOpen"
    class="fixed top-6 right-6 z-50 md:hidden p-3 bg-slate-900 border border-slate-800 rounded-2xl text-blue-500 cursor-pointer"
  >
    <X v-if="isOpen" :size="20" />
    <Menu v-else :size="20" />
  </button>

  <aside
    :class="[
      'fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 border-r border-slate-800 p-8 transition-transform duration-500 flex flex-col md:translate-x-0 md:static md:h-screen',
      isOpen ? 'translate-x-0' : '-translate-x-full'
    ]"
  >
    <!-- Logo -->
    <div class="mb-12">
      <h1 class="text-xl font-black tracking-tighter uppercase">
        ALTTASK<span class="text-blue-500">.</span>PRO
      </h1>
    </div>

    <!-- Nav -->
    <nav class="flex-1 space-y-2">
      <button
        v-for="item in navItems"
        :key="item.id"
        @click="() => { $emit('filterChange', item.id); isOpen = false }"
        :class="[
          'w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all cursor-pointer',
          currentFilter === item.id
            ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
            : 'text-slate-400 hover:bg-white/5 hover:text-white'
        ]"
      >
        <component :is="item.icon" :size="18" />
        {{ item.name }}
      </button>
    </nav>

    <!-- User -->
    <div class="pt-8 border-t border-slate-800 space-y-4">
      <div class="flex items-center gap-4 px-2">
        <div class="w-10 h-10 rounded-2xl bg-blue-500 flex items-center justify-center text-black">
          <User :size="18" />
        </div>
        <div>
          <p class="text-sm font-bold text-white">{{ authStore.loading ? 'Loading...' : authStore.user?.name }}</p>
          <p class="text-[10px] text-slate-500 uppercase tracking-widest font-black">{{ authStore.user?.email }}</p>
        </div>
      </div>
      <button
        @click="handleLogout"
        class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
      >
        <LogOut :size="18" />
        Logout
      </button>
    </div>
  </aside>

  <!-- Overlay -->
  <div v-if="isOpen" @click="isOpen = false" class="fixed inset-0 bg-black/80 backdrop-blur-md z-30 md:hidden" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Sun, ClipboardList, CheckCircle2, User, Menu, X, LogOut } from 'lucide-vue-next'
import { useAuthStore } from '../stores/auth'
import type { FilterType } from '../types'

defineProps<{ currentFilter: FilterType }>()
defineEmits<{ (e: 'filterChange', filter: FilterType): void }>()

const isOpen = ref(false)
const router = useRouter()
const authStore = useAuthStore()

const navItems = [
  { id: 'all' as FilterType, name: 'All Tasks', icon: ClipboardList },
  { id: 'pending' as FilterType, name: 'In Progress', icon: Sun },
  { id: 'done' as FilterType, name: 'Completed', icon: CheckCircle2 },
]

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
