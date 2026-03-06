<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-white">Cảnh báo</h2>
      <div class="flex flex-wrap items-center gap-2">
        <input v-model="search" type="search" placeholder="Tìm kiếm..." class="bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:ring-2 focus:ring-primary/50 w-48" />
        <select v-model="filterSeverity" class="bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white">
          <option value="">Mức độ</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select v-model="filterType" class="bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white">
          <option value="">Loại</option>
          <option value="stranger">Người lạ</option>
          <option value="intrusion">Xâm nhập</option>
          <option value="motion">Chuyển động</option>
          <option value="suspicious">Hành vi đáng ngờ</option>
        </select>
      </div>
    </div>

    <div class="card overflow-hidden p-0">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-500">
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Thời gian</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Loại</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Mô tả</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Camera</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Mức độ</th>
              <th class="text-right py-3 px-4 text-gray-400 font-medium">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="a in filteredAlerts" :key="a.id" class="table-row-hover border-b border-dark-500 last:border-0">
              <td class="py-3 px-4 text-gray-300 font-mono text-sm">{{ a.time }}</td>
              <td class="py-3 px-4">
                <span :class="['px-2 py-0.5 rounded text-xs font-medium', severityClass(a.severity)]">{{ a.type }}</span>
              </td>
              <td class="py-3 px-4 text-white">{{ a.message }}</td>
              <td class="py-3 px-4 text-gray-400">{{ a.camera }}</td>
              <td class="py-3 px-4">
                <span :class="['px-2 py-0.5 rounded text-xs', severityClass(a.severity)]">{{ a.severity }}</span>
              </td>
              <td class="py-3 px-4 text-right">
                <span :class="['text-xs', a.read ? 'text-gray-500' : 'text-primary']">{{ a.read ? 'Đã xử lý' : 'Chưa xử lý' }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const search = ref('')
const filterSeverity = ref('')
const filterType = ref('')

const typeToFilter = { stranger: 'Người lạ', intrusion: 'Xâm nhập', motion: 'Chuyển động', suspicious: 'Hành vi đáng ngờ' }

const alerts = ref([
  { id: 1, time: '14:32', type: 'Người lạ', message: 'Phát hiện người lạ tại cổng chính', camera: 'Cam 1', severity: 'high', read: false },
  { id: 2, time: '14:15', type: 'Chuyển động', message: 'Chuyển động bất thường sân sau', camera: 'Cam 3', severity: 'medium', read: true },
  { id: 3, time: '13:58', type: 'Xâm nhập', message: 'Vượt ranh giới vùng cấm', camera: 'Cam 2', severity: 'critical', read: false },
  { id: 4, time: '13:20', type: 'Hành vi đáng ngờ', message: 'Đối tượng đi lại nhiều lần', camera: 'Cam 1', severity: 'medium', read: true },
  { id: 5, time: '12:45', type: 'Người lạ', message: 'Khuôn mặt không nhận diện', camera: 'Cam 4', severity: 'low', read: true },
])

const filteredAlerts = computed(() => {
  let list = alerts.value
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter(a => a.message.toLowerCase().includes(q) || a.type.toLowerCase().includes(q) || a.camera.toLowerCase().includes(q))
  if (filterSeverity.value) list = list.filter(a => a.severity === filterSeverity.value)
  if (filterType.value) {
    const typeLabel = typeToFilter[filterType.value]
    if (typeLabel) list = list.filter(a => a.type === typeLabel)
  }
  return list
})

function severityClass(s) {
  const map = { critical: 'bg-accent-red/20 text-accent-red', high: 'bg-accent-red/20 text-accent-red', medium: 'bg-accent-yellow/20 text-accent-yellow', low: 'bg-dark-500 text-gray-400' }
  return map[s] || 'bg-dark-500 text-gray-400'
}
</script>
