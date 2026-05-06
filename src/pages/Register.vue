<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-950 p-6">
    <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
      <div class="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />
      <h2 class="text-3xl font-black tracking-tighter text-white mb-2 uppercase relative">Join the Stack</h2>
      <p class="text-slate-500 text-[10px] mb-8 uppercase tracking-[0.3em] font-black relative">Create Account</p>

      <form @submit.prevent="handleRegister" class="space-y-4 relative">
        <div class="relative">
          <User class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" :size="18" />
          <input v-model="formData.name" type="text" placeholder="Identity" required class="w-full bg-slate-950 border border-slate-800 pl-14 pr-5 py-5 rounded-2xl text-sm focus:border-blue-500 outline-none transition-all" />
        </div>
        <div class="relative">
          <Mail class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" :size="18" />
          <input v-model="formData.email" type="email" placeholder="Email Address" required class="w-full bg-slate-950 border border-slate-800 pl-14 pr-5 py-5 rounded-2xl text-sm focus:border-blue-500 outline-none transition-all" />
        </div>
        <div class="relative">
          <Lock class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" :size="18" />
          <input v-model="formData.password" type="password" placeholder="Secure Key" required class="w-full bg-slate-950 border border-slate-800 pl-14 pr-5 py-5 rounded-2xl text-sm focus:border-blue-500 outline-none transition-all" />
        </div>
        <p v-if="error" class="text-red-500 text-[10px] font-black uppercase tracking-widest text-center">{{ error }}</p>
        <button :disabled="loading" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-500/20 disabled:opacity-50">
          <Loader2 v-if="loading" class="animate-spin" :size="20" />
          <UserPlus v-else :size="20" />
          <span class="uppercase tracking-widest text-xs">Initialize</span>
        </button>
      </form>
      <p class="mt-8 text-center text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
        Existing member?
        <RouterLink to="/login" class="text-blue-500 hover:underline ml-1">Login</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { UserPlus, Loader2, Mail, Lock, User } from 'lucide-vue-next'
import type { RegisterData } from '../types'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const formData = reactive<RegisterData>({ name: '', email: '', password: '' })

const handleRegister = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await fetch('https://api.oluwasetemi.dev/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    const data = await response.json() as { token?: string; message?: string }
    if (response.ok) {
      if (data.token) localStorage.setItem('authToken', data.token)
      router.push('/')
    } else {
      error.value = data.message ?? 'Registration failed.'
    }
  } catch {
    error.value = 'System connection error.'
  } finally {
    loading.value = false
  }
}
</script>
