<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-white">Live Monitoring</h2>
      <div class="flex items-center gap-2">
        <span class="text-sm text-gray-400">Layout:</span>
        <div class="flex rounded-lg overflow-hidden border border-dark-500">
          <button v-for="g in gridOptions" :key="g" @click="grid = g" :class="['px-3 py-1.5 text-sm', grid === g ? 'bg-primary text-dark-900' : 'bg-dark-600 text-gray-400 hover:bg-dark-500']">{{ g }}×{{ g }}</button>
        </div>
        <button class="p-2 rounded-lg border border-dark-500 hover:bg-dark-600 text-gray-400" title="Fullscreen">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
        </button>
      </div>
    </div>

    <div class="card p-2">
      <div :class="['grid gap-2', gridClass]">
        <div v-for="i in grid * grid" :key="i" class="aspect-video rounded-lg bg-dark-600 overflow-hidden relative group">
          <div class="absolute inset-0 bg-gradient-to-br from-dark-500 to-dark-700 flex items-center justify-center">
            <svg class="w-16 h-16 text-dark-500 group-hover:text-dark-400 transition" fill="currentColor" viewBox="0 0 24 24"><path d="M18 9v12H6V9h12zm-2 2H8v8h8v-8z"/></svg>
          </div>
          <!-- Overlay info -->
          <div class="absolute top-2 left-2 right-2 flex justify-between items-start">
            <span class="text-xs font-mono text-white/90 bg-black/50 px-2 py-1 rounded">14:32:05</span>
            <span class="text-xs text-gray-400 bg-black/50 px-2 py-1 rounded">Cam {{ i }}</span>
          </div>
          <div class="absolute bottom-2 left-2 flex items-center gap-1 text-xs">
            <span class="w-2 h-2 rounded-full bg-accent-green animate-pulse"></span>
            <span class="text-accent-green">AI Detection ON</span>
          </div>
          <button class="absolute bottom-2 right-2 p-1.5 rounded bg-black/50 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const grid = ref(2)
const gridOptions = [2, 3, 4]
const gridClass = computed(() => {
  const g = grid.value
  return `grid-cols-${g}`
})
</script>

<style scoped>
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
</style>
