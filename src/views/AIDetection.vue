<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center gap-4">
      <h2 class="text-xl font-semibold text-white">AI Detection Events</h2>
      <div class="flex flex-wrap gap-2">
        <select v-model="filterType" class="bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary/50 focus:border-primary">
          <option value="">Tất cả loại</option>
          <option value="known">Người quen</option>
          <option value="stranger">Người lạ</option>
          <option value="motion">Chuyển động</option>
          <option value="intrusion">Xâm nhập</option>
          <option value="line">Vượt ranh giới</option>
          <option value="object">Đồ vật</option>
        </select>
        <select v-model="filterCamera" class="bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary/50">
          <option value="">Tất cả camera</option>
          <option value="1">Cam 1</option>
          <option value="2">Cam 2</option>
          <option value="3">Cam 3</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div v-for="e in filteredEvents" :key="e.id" class="card hover:border-dark-500 transition">
        <div class="aspect-video rounded-lg bg-dark-600 overflow-hidden mb-3 relative">
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-16 h-16 rounded-full bg-dark-500 flex items-center justify-center">
              <svg class="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4V4zm2 2v12h12V6H6z"/></svg>
            </div>
          </div>
          <span :class="['absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-medium', typeBadgeClass(e.type)]">{{ typeLabel(e.type) }}</span>
          <span class="absolute top-2 right-2 px-2 py-0.5 rounded text-xs bg-black/60 text-white">{{ (e.confidence * 100).toFixed(0) }}%</span>
        </div>
        <div class="flex justify-between items-start">
          <div>
            <div class="font-medium text-white">{{ e.camera }}</div>
            <div class="text-xs text-gray-500">{{ e.time }}</div>
          </div>
          <span :class="['text-xs px-2 py-0.5 rounded', typeBadgeClass(e.type)]">{{ typeLabel(e.type) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const filterType = ref('')
const filterCamera = ref('')

const events = ref([
  { id: 1, type: 'stranger', camera: 'Cam 1 - Cổng chính', time: '14:32', confidence: 0.94, cameraId: '1' },
  { id: 2, type: 'known', camera: 'Cam 2 - Sân trước', time: '14:28', confidence: 0.98, cameraId: '2' },
  { id: 3, type: 'motion', camera: 'Cam 3 - Sân sau', time: '14:15', confidence: 0.87, cameraId: '3' },
  { id: 4, type: 'intrusion', camera: 'Cam 2 - Sân trước', time: '13:58', confidence: 0.91, cameraId: '2' },
  { id: 5, type: 'line', camera: 'Cam 1 - Cổng chính', time: '13:45', confidence: 0.89, cameraId: '1' },
  { id: 6, type: 'object', camera: 'Cam 4 - Garage', time: '13:20', confidence: 0.76, cameraId: '4' },
])

const filteredEvents = computed(() => {
  return events.value.filter(e => {
    if (filterType.value && e.type !== filterType.value) return false
    if (filterCamera.value && e.cameraId !== filterCamera.value) return false
    return true
  })
})

function typeLabel(t) {
  const map = { known: 'Người quen', stranger: 'Người lạ', motion: 'Chuyển động', intrusion: 'Xâm nhập', line: 'Vượt ranh giới', object: 'Đồ vật' }
  return map[t] || t
}
function typeBadgeClass(t) {
  const map = {
    known: 'bg-accent-green/20 text-accent-green',
    stranger: 'bg-accent-yellow/20 text-accent-yellow',
    motion: 'bg-primary/20 text-primary',
    intrusion: 'bg-accent-red/20 text-accent-red',
    line: 'bg-accent-red/20 text-accent-red',
    object: 'bg-primary/20 text-primary',
  }
  return map[t] || 'bg-dark-500 text-gray-400'
}
</script>
