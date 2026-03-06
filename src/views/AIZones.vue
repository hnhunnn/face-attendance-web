<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-white">AI Zone Configuration</h2>
      <div class="flex items-center gap-2">
        <select class="bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white">
          <option>Chọn camera để vẽ vùng</option>
          <option>Cam 1 - Cổng chính</option>
          <option>Cam 2 - Sân trước</option>
          <option>Cam 3 - Sân sau</option>
        </select>
        <button class="btn-primary">Lưu cấu hình</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div class="lg:col-span-3 card p-0 overflow-hidden">
        <div class="aspect-video bg-dark-600 relative">
          <div class="absolute inset-0 flex items-center justify-center">
            <svg class="w-24 h-24 text-dark-500" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4V4zm2 2v12h12V6H6z"/></svg>
          </div>
          <!-- Placeholder zones -->
          <div class="absolute top-1/4 left-1/4 w-1/3 h-1/3 border-2 border-dashed border-accent-red/60 rounded pointer-events-none"></div>
          <div class="absolute bottom-1/4 right-1/4 w-1/4 h-1/4 border-2 border-dashed border-accent-yellow/60 rounded pointer-events-none"></div>
          <div class="absolute top-1/2 left-1/2 w-1/5 h-1/5 border-2 border-dashed border-primary/60 rounded pointer-events-none"></div>
          <div class="absolute top-2 left-2 flex gap-2">
            <span class="px-2 py-1 rounded text-xs bg-accent-red/20 text-accent-red">Intrusion Zone</span>
            <span class="px-2 py-1 rounded text-xs bg-accent-yellow/20 text-accent-yellow">Line Crossing</span>
            <span class="px-2 py-1 rounded text-xs bg-primary/20 text-primary">Restricted Area</span>
          </div>
        </div>
        <p class="p-3 text-sm text-gray-500">Vẽ vùng trực tiếp trên khung hình. Kéo để tạo polygon hoặc đường thẳng.</p>
      </div>

      <div class="space-y-4">
        <div class="card">
          <h3 class="font-medium text-white mb-3">Loại vùng</h3>
          <ul class="space-y-2">
            <li class="flex items-center gap-2 text-sm">
              <span class="w-4 h-4 rounded border-2 border-accent-red"></span>
              <span class="text-gray-300">Intrusion Zone</span>
            </li>
            <li class="flex items-center gap-2 text-sm">
              <span class="w-4 h-4 rounded border-2 border-accent-yellow"></span>
              <span class="text-gray-300">Line Crossing</span>
            </li>
            <li class="flex items-center gap-2 text-sm">
              <span class="w-4 h-4 rounded border-2 border-primary"></span>
              <span class="text-gray-300">Restricted Area</span>
            </li>
          </ul>
        </div>
        <div class="card">
          <h3 class="font-medium text-white mb-3">Vùng đã tạo</h3>
          <ul class="space-y-2 text-sm text-gray-400">
            <li>Zone 1 - Intrusion (Cam 1)</li>
            <li>Line 1 - Crossing (Cam 1)</li>
            <li>Restricted 1 (Cam 2)</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
