<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-white">User Management</h2>
      <button class="btn-primary flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        Tạo user
      </button>
    </div>

    <div class="card overflow-hidden p-0">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-500">
              <th class="text-left py-3 px-4 text-gray-400 font-medium">User</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Email</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Role</th>
              <th class="text-left py-3 px-4 text-gray-400 font-medium">Trạng thái</th>
              <th class="text-right py-3 px-4 text-gray-400 font-medium">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id" class="table-row-hover border-b border-dark-500 last:border-0">
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-dark-600 flex items-center justify-center text-primary font-medium">{{ u.name.charAt(0) }}</div>
                  <span class="font-medium text-white">{{ u.name }}</span>
                </div>
              </td>
              <td class="py-3 px-4 text-gray-400">{{ u.email }}</td>
              <td class="py-3 px-4">
                <span :class="['px-2 py-0.5 rounded text-xs font-medium', roleClass(u.role)]">{{ u.role }}</span>
              </td>
              <td class="py-3 px-4">
                <span :class="['text-sm', u.active ? 'text-accent-green' : 'text-accent-red']">{{ u.active ? 'Hoạt động' : 'Khóa' }}</span>
              </td>
              <td class="py-3 px-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <button class="p-2 rounded-lg hover:bg-dark-600 text-gray-400 hover:text-white" title="Phân quyền">Phân quyền</button>
                  <button v-if="u.active" class="p-2 rounded-lg hover:bg-dark-600 text-accent-yellow hover:text-accent-red" title="Khóa">Khóa</button>
                  <button v-else class="p-2 rounded-lg hover:bg-dark-600 text-accent-green" title="Mở khóa">Mở</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card max-w-lg">
      <h3 class="font-medium text-white mb-2">Roles</h3>
      <ul class="text-sm text-gray-400 space-y-1">
        <li><strong class="text-primary">Admin</strong> – Toàn quyền hệ thống</li>
        <li><strong class="text-accent-yellow">Security</strong> – Xem live, cảnh báo, playback</li>
        <li><strong class="text-gray-400">Viewer</strong> – Chỉ xem live và playback</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const users = ref([
  { id: 1, name: 'Admin', email: 'admin@security.local', role: 'Admin', active: true },
  { id: 2, name: 'Nguyễn Bảo vệ', email: 'security@local', role: 'Security', active: true },
  { id: 3, name: 'Trần Xem', email: 'viewer@local', role: 'Viewer', active: true },
  { id: 4, name: 'Lê Cũ', email: 'old@local', role: 'Viewer', active: false },
])

function roleClass(r) {
  const map = { Admin: 'bg-primary/20 text-primary', Security: 'bg-accent-yellow/20 text-accent-yellow', Viewer: 'bg-dark-500 text-gray-400' }
  return map[r] || 'bg-dark-500 text-gray-400'
}
</script>
