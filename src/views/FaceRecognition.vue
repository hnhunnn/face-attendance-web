<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-white">Face Recognition</h2>
      <button class="btn-primary flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        Thêm khuôn mặt
      </button>
    </div>

    <div class="flex gap-2 mb-4">
      <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id" :class="['px-4 py-2 rounded-lg text-sm font-medium transition', activeTab === tab.id ? 'bg-primary text-dark-900' : 'bg-dark-600 text-gray-400 hover:bg-dark-500']">{{ tab.label }}</button>
    </div>

    <div v-if="activeTab !== 'add'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <div v-for="p in filteredFaces" :key="p.id" class="card flex flex-col items-center text-center">
        <div class="w-24 h-24 rounded-full bg-dark-600 flex items-center justify-center mb-3 overflow-hidden">
          <svg class="w-12 h-12 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </div>
        <div class="font-medium text-white">{{ p.name }}</div>
        <div class="text-xs text-gray-500">{{ p.role }} • {{ p.appearances }} lần xuất hiện</div>
        <div class="mt-3 flex gap-2">
          <button class="text-xs text-primary hover:underline">Lịch sử</button>
          <button class="text-xs text-gray-400 hover:text-white">Chỉnh sửa</button>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'add'" class="card max-w-md">
      <h3 class="text-lg font-medium text-white mb-3">Upload ảnh khuôn mặt</h3>
      <div class="border-2 border-dashed border-dark-500 rounded-lg p-8 text-center text-gray-400 hover:border-primary/50 transition">
        <svg class="w-12 h-12 mx-auto mb-2 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        <p class="text-sm">Kéo thả ảnh hoặc click để chọn</p>
        <p class="text-xs mt-1">JPG, PNG. Gán tên sau khi upload.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('family')
const tabs = [
  { id: 'family', label: 'Người nhà' },
  { id: 'staff', label: 'Nhân viên' },
  { id: 'guest', label: 'Khách' },
  { id: 'add', label: '+ Thêm' },
]

const faces = ref([
  { id: 1, name: 'Nguyễn Văn A', role: 'Người nhà', category: 'family', appearances: 45 },
  { id: 2, name: 'Trần Thị B', role: 'Người nhà', category: 'family', appearances: 38 },
  { id: 3, name: 'Lê Văn C', role: 'Nhân viên', category: 'staff', appearances: 12 },
  { id: 4, name: 'Phạm Thị D', role: 'Khách', category: 'guest', appearances: 3 },
])

const filteredFaces = computed(() => {
  if (activeTab.value === 'add') return []
  return faces.value.filter(f => f.category === activeTab.value)
})
</script>
