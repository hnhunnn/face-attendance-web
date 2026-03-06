<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-white">Danh sách Camera</h2>
      <button class="btn-primary flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        Thêm camera
      </button>
    </div>

    <div class="card overflow-hidden p-0">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-500">
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Camera</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Vị trí</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Trạng thái</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Preview</th>
              <th class="text-right py-3 px-4 text-gray-400 font-medium">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cam in cameras" :key="cam.id" class="table-row-hover border-b border-dark-500 last:border-0">
              <td class="py-3 px-4">
                <div class="font-medium text-white">{{ cam.name }}</div>
                <div class="text-xs text-gray-500">ID: {{ cam.id }}</div>
              </td>
              <td class="py-3 px-4 text-gray-300">{{ cam.location }}</td>
              <td class="py-3 px-4">
                <span :class="['inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium', cam.online ? 'bg-accent-green/20 text-accent-green' : 'bg-accent-red/20 text-accent-red']">
                  <span class="w-1.5 h-1.5 rounded-full" :class="cam.online ? 'bg-accent-green' : 'bg-accent-red'"></span>
                  {{ cam.online ? 'Online' : 'Offline' }}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="w-24 aspect-video rounded bg-dark-600 flex items-center justify-center overflow-hidden">
                  <div class="text-dark-500">
                    <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M18 9v12H6V9h12z"/></svg>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <router-link :to="'/live?cam=' + cam.id" class="p-2 rounded-lg hover:bg-dark-600 text-primary" title="Xem trực tiếp">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  </router-link>
                  <button class="p-2 rounded-lg hover:bg-dark-600 text-gray-400 hover:text-white" title="Chỉnh sửa">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button class="p-2 rounded-lg hover:bg-dark-600 text-gray-400 hover:text-accent-red" title="Xóa">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const cameras = ref([
  { id: 'CAM-001', name: 'Camera Cổng chính', location: 'Cổng vào', online: true },
  { id: 'CAM-002', name: 'Camera Sân trước', location: 'Sân trước', online: true },
  { id: 'CAM-003', name: 'Camera Sân sau', location: 'Sân sau', online: true },
  { id: 'CAM-004', name: 'Camera Hành lang', location: 'Tầng 1', online: false },
  { id: 'CAM-005', name: 'Camera Garage', location: 'Garage', online: true },
])
</script>
