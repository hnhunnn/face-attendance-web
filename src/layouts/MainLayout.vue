<template>
  <div class="flex h-screen bg-dark-900 overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-64 flex-shrink-0 bg-dark-800 border-r border-dark-500 flex flex-col">
      <div class="p-4 border-b border-dark-500">
        <div class="flex items-center gap-2">
          <div class="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <span class="font-semibold text-white">Smart Security</span>
        </div>
      </div>
      <nav class="flex-1 overflow-y-auto py-3 px-2">
        <router-link v-for="item in menuItems" :key="item.path" :to="item.path" class="sidebar-link mb-1">
          <component :is="item.iconComponent" class="w-5 h-5 flex-shrink-0" />
          <span class="truncate">{{ item.label }}</span>
        </router-link>
      </nav>
      <div class="p-3 border-t border-dark-500">
        <div class="text-xs text-gray-500 px-3">v1.0 • AI Security</div>
      </div>
    </aside>

    <!-- Main -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Topbar -->
      <header class="h-14 flex-shrink-0 bg-dark-800 border-b border-dark-500 flex items-center justify-between px-6">
        <h1 class="text-lg font-semibold text-white">{{ currentTitle }}</h1>
        <div class="flex items-center gap-4">
          <button class="relative p-2 rounded-lg hover:bg-dark-600 text-gray-400 hover:text-white transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span v-if="notificationCount" class="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-red"></span>
          </button>
          <div class="w-px h-6 bg-dark-500"></div>
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">A</div>
            <div>
              <div class="text-sm font-medium text-white">Admin</div>
              <div class="text-xs text-gray-500">admin@security.local</div>
            </div>
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 overflow-auto p-6">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component v-if="Component" :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const notificationCount = 3

const menuItems = [
  { path: '/', label: 'Dashboard', iconComponent: 'IconDashboard' },
  { path: '/cameras', label: 'Quản lý Camera', iconComponent: 'IconCamera' },
  { path: '/live', label: 'Live Monitoring', iconComponent: 'IconLive' },
  { path: '/ai-detection', label: 'AI Detection', iconComponent: 'IconAI' },
  { path: '/face-recognition', label: 'Face Recognition', iconComponent: 'IconFace' },
  { path: '/alerts', label: 'Cảnh báo', iconComponent: 'IconAlert' },
  { path: '/playback', label: 'Video Playback', iconComponent: 'IconPlayback' },
  { path: '/zones', label: 'AI Zone Config', iconComponent: 'IconZone' },
  { path: '/users', label: 'User Management', iconComponent: 'IconUsers' },
  { path: '/settings', label: 'Settings', iconComponent: 'IconSettings' },
]

const currentTitle = computed(() => {
  const t = route.meta?.title || route.name
  const map = {
    Dashboard: 'Dashboard',
    Cameras: 'Quản lý Camera',
    LiveMonitoring: 'Live Monitoring',
    AIDetection: 'AI Detection',
    FaceRecognition: 'Face Recognition',
    Alerts: 'Cảnh báo',
    VideoPlayback: 'Video Playback',
    AIZones: 'Cấu hình vùng AI',
    UserManagement: 'Quản lý người dùng',
    Settings: 'Cài đặt',
  }
  return map[t] || t
})
</script>

<script>
import SidebarIcons from '../components/SidebarIcons.js'
export default {
  components: SidebarIcons
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
