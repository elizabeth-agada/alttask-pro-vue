<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-1000">
    <!-- HEADER -->
    <header class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 mt-16 md:mt-0">
      <div>
        <div class="flex items-center gap-2 text-accent mb-2">
          <Sparkles :size="14" class="animate-pulse" />
          <span class="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Task Engine Active</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black tracking-tighter">My Day</h2>
        <p v-if="authStore.user" class="text-xs text-muted mt-2">Welcome, {{ authStore.user.name }}</p>
      </div>
      <button
        @click="isModalOpen = true"
        class="bg-accent hover:bg-blue-600 text-white px-8 py-4 rounded-3xl font-bold flex items-center gap-3 shadow-xl active:scale-95"
      >
        <Plus :size="20" :stroke-width="3" />
        <span class="text-xs uppercase tracking-widest">New Task</span>
      </button>
    </header>

    <!-- SEARCH -->
    <div class="flex flex-col lg:flex-row gap-4 mb-10">
      <div class="relative flex-1">
        <Search class="absolute left-5 top-1/2 -translate-y-1/2 text-muted/40" :size="18" />
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Search titles..."
          class="w-full bg-surface border border-border pl-14 pr-6 py-4 rounded-2xl text-sm outline-none"
        />
      </div>
    </div>

    <!-- TASK LIST -->
    <div class="space-y-3 min-h-[400px]">
      <div v-if="isLoading" class="py-32 flex flex-col items-center gap-4">
        <Loader2 class="animate-spin text-accent" :size="32" />
      </div>
      <p v-else-if="isError" class="text-red-500 text-center">Failed to load tasks</p>
      <template v-else>
        <TaskCard
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle="(id, completed) => toggleTask(id, completed)"
          @delete="(id) => removeTask(id)"
        />
      </template>
    </div>

    <!-- PAGINATION -->
    <footer class="flex justify-between items-center mt-12 pt-8 border-t border-border">
      <button @click="page = Math.max(1, page - 1)" :disabled="page === 1" class="flex items-center">
        <ChevronLeft :size="16" /> Prev
      </button>
      <span>Stack {{ page }}</span>
      <button @click="page++" :disabled="(tasks ?? []).length < 10" class="flex items-center">
        Next <ChevronRight :size="16" />
      </button>
    </footer>

    <!-- MODAL -->
    <AddTaskModal
      :is-open="isModalOpen"
      :is-pending="addPending"
      :error="createError"
      @close="isModalOpen = false"
      @add="handleAddTask"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { Plus, Search, Loader2, Sparkles, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import axios from 'axios'
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/api'
import TaskCard from '../components/TaskCard.vue'
import AddTaskModal from '../components/AddTaskModal.vue'
import { useAuthStore } from '../stores/auth'
import type { Task } from '../types'

const authStore = useAuthStore()
const queryClient = useQueryClient()
const isModalOpen = ref(false)
const page = ref(1)
const searchTerm = ref('')
const createError = ref('')
const addPending = ref(false)

const { data: tasks, isLoading, isError } = useQuery({
  queryKey: computed(() => ['tasks', page.value]),
  queryFn: () => fetchTasks(page.value),
})

const filteredTasks = computed<Task[]>(() =>
  (tasks.value ?? []).filter((t) =>
    t.title.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
)

const toggleMutation = useMutation({
  mutationFn: ({ id, completed }: { id: Task['id']; completed: boolean }) => updateTask(id, { completed }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
})

const deleteMutation = useMutation({
  mutationFn: deleteTask,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
})

const toggleTask = (id: Task['id'], completed: boolean) => toggleMutation.mutate({ id, completed })
const removeTask = (id: Task['id']) => deleteMutation.mutate(id)

const handleAddTask = async (name: string) => {
  addPending.value = true
  createError.value = ''
  try {
    await createTask(name)
    await queryClient.invalidateQueries({ queryKey: ['tasks'] })
    page.value = 1
    isModalOpen.value = false
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      createError.value = (err.response?.data as { message?: string })?.message ?? 'Task creation failed'
    } else {
      createError.value = 'Task creation failed'
    }
  } finally {
    addPending.value = false
  }
}
</script>
