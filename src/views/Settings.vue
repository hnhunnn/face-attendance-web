<template>
  <div class="space-y-8 max-w-3xl">
    <h2 class="text-xl font-semibold text-white">Cài đặt hệ thống</h2>

    <div class="card">
      <h3 class="text-lg font-medium text-white mb-4">AI Detection</h3>
      <div class="space-y-4">
        <label class="flex items-center justify-between">
          <span class="text-gray-300">Bật nhận diện khuôn mặt</span>
          <input v-model="settings.faceRecognition" type="checkbox" class="rounded bg-dark-600 border-dark-500 text-primary focus:ring-primary/50" />
        </label>
        <label class="flex items-center justify-between">
          <span class="text-gray-300">Phát hiện chuyển động</span>
          <input v-model="settings.motionDetection" type="checkbox" class="rounded bg-dark-600 border-dark-500 text-primary focus:ring-primary/50" />
        </label>
        <label class="flex items-center justify-between">
          <span class="text-gray-300">Cảnh báo vùng cấm (Intrusion)</span>
          <input v-model="settings.intrusionAlert" type="checkbox" class="rounded bg-dark-600 border-dark-500 text-primary focus:ring-primary/50" />
        </label>
        <div>
          <label class="block text-gray-300 mb-1">Ngưỡng độ tin cậy AI (%)</label>
          <input v-model.number="settings.confidenceThreshold" type="range" min="50" max="100" class="w-full h-2 rounded bg-dark-500 accent-primary" />
          <span class="text-sm text-gray-500">{{ settings.confidenceThreshold }}%</span>
        </div>
      </div>
    </div>

    <div class="card">
      <h3 class="text-lg font-medium text-white mb-4">Cảnh báo</h3>
      <div class="space-y-4">
        <label class="flex items-center justify-between">
          <span class="text-gray-300">Email khi có cảnh báo</span>
          <input v-model="settings.alertEmail" type="checkbox" class="rounded bg-dark-600 border-dark-500 text-primary focus:ring-primary/50" />
        </label>
        <label class="flex items-center justify-between">
          <span class="text-gray-300">Push notification</span>
          <input v-model="settings.pushNotification" type="checkbox" class="rounded bg-dark-600 border-dark-500 text-primary focus:ring-primary/50" />
        </label>
        <div>
          <label class="block text-gray-300 mb-1">Email nhận cảnh báo</label>
          <input v-model="settings.alertEmailAddress" type="email" class="w-full bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-primary/50" />
        </div>
      </div>
    </div>

    <div class="card">
      <h3 class="text-lg font-medium text-white mb-4">Storage</h3>
      <div class="space-y-4">
        <div>
          <label class="block text-gray-300 mb-1">Lưu video (ngày)</label>
          <input v-model.number="settings.retentionDays" type="number" min="1" max="365" class="w-full bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-primary/50" />
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-gray-400">Dung lượng đã dùng</span>
          <span class="text-white">128 GB / 500 GB</span>
        </div>
        <div class="h-2 rounded-full bg-dark-600 overflow-hidden">
          <div class="h-full rounded-full bg-primary/60" :style="{ width: storagePercent + '%' }"></div>
        </div>
      </div>
    </div>

    <div class="flex gap-3">
      <button class="btn-primary" @click="saveSettings">Lưu cài đặt</button>
      <button class="px-4 py-2 rounded-lg border border-dark-500 text-gray-400 hover:bg-dark-600" @click="resetSettings">Hủy</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const settings = ref({
  faceRecognition: true,
  motionDetection: true,
  intrusionAlert: true,
  confidenceThreshold: 85,
  alertEmail: true,
  pushNotification: true,
  alertEmailAddress: 'admin@security.local',
  retentionDays: 30,
})

const storagePercent = computed(() => 25.6)

function saveSettings() {
  // TODO: call API
}

function resetSettings() {
  settings.value = {
    faceRecognition: true,
    motionDetection: true,
    intrusionAlert: true,
    confidenceThreshold: 85,
    alertEmail: true,
    pushNotification: true,
    alertEmailAddress: 'admin@security.local',
    retentionDays: 30,
  }
}
</script>
