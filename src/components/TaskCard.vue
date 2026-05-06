<template>
  <div class="group flex items-center justify-between p-5 bg-surface border border-border rounded-2xl hover:border-accent/40 transition-all">
    <div class="flex items-center gap-4 flex-1">
      <button
        @click="$emit('toggle', task.id, !task.completed)"
        :class="task.completed ? 'text-green-500' : 'text-muted/40'"
      >
        <CheckCircle2 v-if="task.completed" :size="22" />
        <Circle v-else :size="22" />
      </button>
      <RouterLink
        :to="`/todo/${task.id}`"
        :class="['text-sm font-semibold', task.completed ? 'text-muted line-through' : 'text-white']"
      >
        {{ task.title }}
      </RouterLink>
    </div>
    <button @click="$emit('delete', task.id)" class="text-muted hover:text-red-500">
      <Trash2 :size="18" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { CheckCircle2, Circle, Trash2 } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Task } from '../types'

defineProps<{ task: Task }>()
defineEmits<{
  (e: 'toggle', id: Task['id'], completed: boolean): void
  (e: 'delete', id: Task['id']): void
}>()
</script>
