<template>
  <div class="space-y-6">
    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-gray-400 text-sm">Camera đang hoạt động</span>
          <div class="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
          </div>
        </div>
        <div class="text-2xl font-bold text-white">8</div>
        <div class="text-xs text-accent-green">Tất cả online</div>
      </div>
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-gray-400 text-sm">Cảnh báo hôm nay</span>
          <div class="w-10 h-10 rounded-lg bg-accent-red/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-accent-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          </div>
        </div>
        <div class="text-2xl font-bold text-white">12</div>
        <div class="text-xs text-accent-yellow">3 chưa xử lý</div>
      </div>
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-gray-400 text-sm">Người lạ phát hiện</span>
          <div class="w-10 h-10 rounded-lg bg-accent-yellow/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-accent-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
        </div>
        <div class="text-2xl font-bold text-white">5</div>
        <div class="text-xs text-gray-400">Trong 24h qua</div>
      </div>
      <div class="stat-card">
        <div class="flex items-center justify-between">
          <span class="text-gray-400 text-sm">Chuyển động phát hiện</span>
          <div class="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
        </div>
        <div class="text-2xl font-bold text-white">247</div>
        <div class="text-xs text-gray-400">Hôm nay</div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Live Preview -->
      <div class="lg:col-span-2 card">
        <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-accent-green animate-pulse"></span>
          Live Preview
        </h2>
        <div class="grid grid-cols-2 gap-3">
          <div v-for="i in 4" :key="i" class="aspect-video rounded-lg bg-dark-600 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-br from-dark-500 to-dark-700 flex items-center justify-center">
              <svg class="w-12 h-12 text-dark-500" fill="currentColor" viewBox="0 0 24 24"><path d="M18 9v12H6V9h12zm-2 2H8v8h8v-8z"/></svg>
            </div>
            <div class="absolute bottom-2 left-2 right-2 flex justify-between text-xs">
              <span class="text-gray-400">Cam {{ i }}</span>
              <span class="text-accent-green">Live</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Alerts -->
      <div class="card">
        <h2 class="text-lg font-semibold text-white mb-4">Recent Alerts</h2>
        <ul class="space-y-3">
          <li v-for="a in recentAlerts" :key="a.id" class="flex items-start gap-3 p-2 rounded-lg hover:bg-dark-600 transition">
            <span :class="['w-2 h-2 rounded-full mt-1.5 flex-shrink-0', a.severity === 'high' ? 'bg-accent-red' : 'bg-accent-yellow']"></span>
            <div class="min-w-0 flex-1">
              <div class="text-sm text-white truncate">{{ a.message }}</div>
              <div class="text-xs text-gray-500">{{ a.time }}</div>
            </div>
          </li>
        </ul>
        <router-link to="/alerts" class="mt-3 block text-sm text-primary hover:underline">Xem tất cả →</router-link>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Motion detection chart -->
      <div class="card">
        <h2 class="text-lg font-semibold text-white mb-4">Phát hiện chuyển động (7 ngày)</h2>
        <div class="h-48 flex items-end gap-1">
          <div v-for="(v, i) in motionData" :key="'motion-' + i" class="flex-1 flex flex-col items-center gap-1">
            <div class="w-full rounded-t bg-primary/60 transition hover:bg-primary/80" :style="{ height: (v / maxMotion) * 100 + '%', minHeight: '4px' }"></div>
            <span class="text-xs text-gray-500">{{ labels[i] }}</span>
          </div>
        </div>
      </div>

      <!-- Activity timeline -->
      <div class="card">
        <h2 class="text-lg font-semibold text-white mb-4">Activity Timeline</h2>
        <div class="space-y-4">
          <div v-for="(e, i) in timeline" :key="'timeline-' + e.time + '-' + i" class="flex gap-3">
            <div class="flex flex-col items-center">
              <span :class="['w-3 h-3 rounded-full', e.type === 'alert' ? 'bg-accent-red' : 'bg-primary']"></span>
              <span v-if="i < timeline.length - 1" class="w-px flex-1 bg-dark-500 mt-1"></span>
            </div>
            <div class="pb-4 flex-1">
              <div class="text-sm text-white">{{ e.text }}</div>
              <div class="text-xs text-gray-500">{{ e.time }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const recentAlerts = ref([
  { id: 1, message: 'Phát hiện người lạ - Cam 1', time: '2 phút trước', severity: 'high' },
  { id: 2, message: 'Chuyển động bất thường - Cam 3', time: '15 phút trước', severity: 'medium' },
  { id: 3, message: 'Xâm nhập vùng cấm - Cam 2', time: '32 phút trước', severity: 'high' },
  { id: 4, message: 'Nhận diện: Nguyễn Văn A', time: '1 giờ trước', severity: 'low' },
  { id: 5, message: 'Chuyển động - Cam 4', time: '1 giờ trước', severity: 'medium' },
])

const motionData = ref([120, 98, 156, 134, 189, 145, 247])
const labels = ref(['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'])
const maxMotion = computed(() => Math.max(...motionData.value))

const timeline = ref([
  { text: 'Cảnh báo: Người lạ tại cổng chính', time: '14:32', type: 'alert' },
  { text: 'Nhận diện khuôn mặt: Admin', time: '14:28', type: 'info' },
  { text: 'Chuyển động phát hiện - Sân sau', time: '14:15', type: 'info' },
  { text: 'Cảnh báo: Vượt ranh giới Cam 2', time: '13:58', type: 'alert' },
  { text: 'Camera 3 kết nối lại', time: '13:40', type: 'info' },
])
</script>
