import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'Dashboard', component: () => import('../views/Dashboard.vue'), meta: { icon: 'dashboard' } },
      { path: 'cameras', name: 'Cameras', component: () => import('../views/Cameras.vue'), meta: { icon: 'camera' } },
      { path: 'live', name: 'LiveMonitoring', component: () => import('../views/LiveMonitoring.vue'), meta: { icon: 'live' } },
      { path: 'ai-detection', name: 'AIDetection', component: () => import('../views/AIDetection.vue'), meta: { icon: 'ai' } },
      { path: 'face-recognition', name: 'FaceRecognition', component: () => import('../views/FaceRecognition.vue'), meta: { icon: 'face' } },
      { path: 'alerts', name: 'Alerts', component: () => import('../views/Alerts.vue'), meta: { icon: 'alert' } },
      { path: 'playback', name: 'VideoPlayback', component: () => import('../views/VideoPlayback.vue'), meta: { icon: 'playback' } },
      { path: 'zones', name: 'AIZones', component: () => import('../views/AIZones.vue'), meta: { icon: 'zone' } },
      { path: 'users', name: 'UserManagement', component: () => import('../views/UserManagement.vue'), meta: { icon: 'users' } },
      { path: 'settings', name: 'Settings', component: () => import('../views/Settings.vue'), meta: { icon: 'settings' } },
    ]
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
