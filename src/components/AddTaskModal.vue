<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
      <div class="bg-surface border border-border w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl relative">
        <div class="flex justify-between items-center mb-8">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
              <Target :size="20" />
            </div>
            <h3 class="text-xl font-black text-white">Create Task</h3>
          </div>
          <button @click="$emit('close')" class="p-2 text-muted hover:text-white transition cursor-pointer">
            <X :size="20" />
          </button>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <input
            v-model="taskName"
            autofocus
            placeholder="What's the goal for today?"
            class="w-full bg-primary border border-border p-5 rounded-2xl text-sm outline-none"
          />
          <p v-if="error" class="text-red-400 text-xs font-bold text-center">{{ error }}</p>
          <div class="flex gap-3">
            <button type="button" @click="$emit('close')" class="flex-1 py-4 text-xs font-bold text-muted hover:text-white transition cursor-pointer">
              Cancel
            </button>
            <button
              type="submit"
              :disabled="isPending || !taskName.trim()"
              class="flex-1 bg-accent text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-30 cursor-pointer"
            >
              <Loader2 v-if="isPending" class="animate-spin" :size="18" />
              <Plus v-else :size="18" />
              <span class="text-xs uppercase">Add to Stack</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { X, Plus, Loader2, Target } from 'lucide-vue-next'

const props = defineProps<{ isOpen: boolean; isPending: boolean; error: string }>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'add', name: string): void
}>()

const taskName = ref('')

watch(() => props.isOpen, (val) => {
  if (!val) taskName.value = ''
})

const handleSubmit = () => {
  if (!taskName.value.trim()) return
  emit('add', taskName.value)
}
</script>
