import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../layouts/AppLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', component: () => import('../pages/Dashboard.vue') },
      { path: 'todo/:todoId', component: () => import('../pages/TodoDetails.vue') },
      { path: 'test-error', component: () => import('../pages/ErrorTest.vue') },
    ],
  },
  { path: '/login', component: () => import('../pages/Login.vue') },
  { path: '/register', component: () => import('../pages/Register.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('../pages/NotFound.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const token = localStorage.getItem('authToken')
  if (to.meta.requiresAuth && !token) {
    return '/login'
  }
})

export default router
