<template>
  <div class="p-6">
    <RouterLink to="/" class="text-accent mb-6 inline-block">← Back</RouterLink>
    <div v-if="isLoading" class="text-muted">Loading...</div>
    <div v-else-if="isError" class="text-red-500">Error loading task</div>
    <div v-else class="bg-surface border border-border rounded-2xl p-8 space-y-4">
      <h1 class="text-2xl font-black text-white">{{ task?.title }}</h1>
      <p class="text-muted text-sm">ID: {{ task?.id }}</p>
      <p class="text-muted text-sm">User: {{ task?.userId }}</p>
      <span :class="['px-3 py-1 rounded-full text-xs font-bold', task?.completed ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400']">
        {{ task?.completed ? 'Completed' : 'Pending' }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, RouterLink } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { fetchTaskById } from '../api/api'

const route = useRoute()
const todoId = route.params.todoId as string

const { data: task, isLoading, isError } = useQuery({
  queryKey: ['task', todoId],
  queryFn: () => fetchTaskById(todoId),
})
</script>
