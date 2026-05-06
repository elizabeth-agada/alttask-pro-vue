<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-950 p-6">
    <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-10">
      <h2 class="text-3xl font-black text-white mb-6">Login</h2>
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div class="relative">
          <Mail class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input v-model="email" type="email" required placeholder="Email" class="w-full bg-slate-950 border border-slate-800 pl-12 py-4 rounded-xl" />
        </div>
        <div class="relative">
          <Lock class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input v-model="password" type="password" required placeholder="Password" class="w-full bg-slate-950 border border-slate-800 pl-12 py-4 rounded-xl" />
        </div>
        <p v-if="loginError" class="text-red-500 text-sm text-center">{{ loginError }}</p>
        <button :disabled="isPending" class="w-full bg-blue-500 hover:bg-blue-600 py-4 rounded-xl flex items-center justify-center gap-2 text-white font-bold">
          <Loader2 v-if="isPending" class="animate-spin" />
          <LogIn v-else :size="18" />
          Login
        </button>
      </form>
      <p class="mt-6 text-center text-slate-400">
        No account?
        <RouterLink to="/register" class="text-blue-400 ml-1">Register</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { LogIn, Loader2, Mail, Lock } from 'lucide-vue-next'
import { loginUser } from '../api/api'

const router = useRouter()
const email = ref('')
const password = ref('')
const isPending = ref(false)
const loginError = ref('')

const handleLogin = async () => {
  isPending.value = true
  loginError.value = ''
  try {
    await loginUser({ email: email.value, password: password.value })
    router.push('/')
  } catch {
    loginError.value = 'Invalid email or password'
  } finally {
    isPending.value = false
  }
}
</script>
