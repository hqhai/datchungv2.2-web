import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', redirect: '/friends' },
        { path: 'friends', component: () => import('../views/FriendsView.vue') },
        { path: 'products', component: () => import('../views/ProductsView.vue') },
        { path: 'carts', component: () => import('../views/CartManagerView.vue') },
        { path: 'dashboard', component: () => import('../views/DashboardView.vue') }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    }
  ]
})

export default router
