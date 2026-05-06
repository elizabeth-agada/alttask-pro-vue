<template>
  <div class="h-[60vh] flex flex-col items-center justify-center text-center">
    <Compass :size="64" class="text-accent mb-6 animate-pulse" />
    <h1 class="text-6xl font-black mb-4">404</h1>
    <p class="text-muted mb-8">This task exists in a parallel universe.</p>
    <RouterLink to="/" class="flex items-center gap-2 bg-accent px-6 py-3 rounded-xl font-bold text-white">
      <Home :size="18" />
      Back to Dashboard
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { Compass, Home } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
</script>
