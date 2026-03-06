<template>
  <div class="space-y-6">
    <h2 class="text-xl font-semibold text-white">Video Playback</h2>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 card">
        <div class="aspect-video rounded-lg bg-dark-600 flex items-center justify-center mb-4">
          <div class="text-center text-gray-500">
            <svg class="w-20 h-20 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            <p class="text-sm">Chọn camera và thời gian để xem lại</p>
          </div>
        </div>
        <div class="flex items-center gap-2 text-sm text-gray-400">
          <span>00:00</span>
          <input type="range" class="flex-1 h-2 rounded bg-dark-500 appearance-none accent-primary" min="0" max="100" value="0" />
          <span>24:00</span>
        </div>
      </div>

      <div class="space-y-4">
        <div class="card">
          <label class="block text-sm font-medium text-gray-400 mb-2">Camera</label>
          <select class="w-full bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-primary/50">
            <option>Cam 1 - Cổng chính</option>
            <option>Cam 2 - Sân trước</option>
            <option>Cam 3 - Sân sau</option>
            <option>Cam 4 - Hành lang</option>
          </select>
        </div>
        <div class="card">
          <label class="block text-sm font-medium text-gray-400 mb-2">Ngày</label>
          <input type="date" class="w-full bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-primary/50" value="2025-03-07" />
        </div>
        <div class="card">
          <label class="block text-sm font-medium text-gray-400 mb-2">Khoảng giờ</label>
          <div class="flex gap-2">
            <input type="time" class="flex-1 bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-white" value="00:00" />
            <span class="self-center text-gray-500">–</span>
            <input type="time" class="flex-1 bg-dark-600 border border-dark-500 rounded-lg px-3 py-2 text-white" value="23:59" />
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn-primary flex-1">Phát</button>
          <button class="px-4 py-2 rounded-lg border border-dark-500 text-gray-400 hover:bg-dark-600 flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Download
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
