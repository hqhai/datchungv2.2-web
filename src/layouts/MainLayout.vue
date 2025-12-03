<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useThemeStore } from '../stores/theme'
import { useI18n } from 'vue-i18n'
import ToastNotification from '../components/ui/ToastNotification.vue'

const isCollapsed = ref(false)
const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const themeStore = useThemeStore()
const { t, locale } = useI18n()

const menuItems = computed(() => [
  { name: t('menu.dashboard'), path: '/dashboard', icon: 'bi-speedometer2' },
  { name: t('menu.friends'), path: '/friends', icon: 'bi-people' },
  { name: t('menu.products'), path: '/products', icon: 'bi-bag' },
  { name: t('menu.carts'), path: '/carts', icon: 'bi-cart' },
])

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const toggleLang = () => {
  locale.value = locale.value === 'vi' ? 'en' : 'vi'
}
</script>

<template>
  <div class="layout">
    <aside :class="['sidebar', { collapsed: isCollapsed }]">
      <div class="sidebar-header">
        <h2 v-if="!isCollapsed" class="logo-text">Đặt Chung Đê</h2>
        <button @click="toggleSidebar" class="toggle-btn">
          <i class="bi" :class="isCollapsed ? 'bi-list' : 'bi-chevron-left'"></i>
        </button>
      </div>

      <nav class="sidebar-nav">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path" 
          :to="item.path"
          class="nav-item"
          :class="{ active: route.path === item.path }"
        >
          <i class="bi icon" :class="item.icon"></i>
          <span v-if="!isCollapsed" class="label">{{ item.name }}</span>
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <div v-if="userStore.currentUser" class="user-info">
          <img :src="userStore.currentUser.avatar" class="avatar" />
          <span v-if="!isCollapsed" class="username">{{ userStore.currentUser.name }}</span>
        </div>
        <button @click="handleLogout" class="logout-btn" title="Logout">
          <i class="bi bi-box-arrow-right icon"></i>
          <span v-if="!isCollapsed">{{ t('menu.logout') }}</span>
        </button>
      </div>
    </aside>

    <div class="main-wrapper">
      <header class="top-header">
        <div class="header-controls">
           <!-- Theme Toggle -->
           <label class="theme-toggle" title="Toggle Theme">
              <input type="checkbox" :checked="themeStore.theme === 'dark'" @change="themeStore.toggleTheme">
              <span class="slider round">
                <i class="bi bi-sun-fill sun-icon"></i>
                <i class="bi bi-moon-stars-fill moon-icon"></i>
              </span>
           </label>

           <!-- Language Dropdown -->
           <div class="lang-dropdown">
             <select v-model="locale" class="lang-select">
               <option value="en">English</option>
               <option value="vi">Tiếng Việt</option>
             </select>
           </div>
        </div>
      </header>

      <main class="content">
        <router-view />
      </main>
    </div>

    <ToastNotification />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-right: 1px solid rgba(255, 255, 255, 0.5);
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  padding: 1.5rem;
  position: sticky;
  top: 0;
  height: 100vh;
  z-index: 100;
}

.sidebar.collapsed {
  width: 80px;
  padding: 1.5rem 0.75rem;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  height: 40px;
}

.logo-text {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.toggle-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-muted);
  padding: 0.5rem;
  border-radius: 0.5rem;
}

.toggle-btn:hover {
  background: rgba(0,0,0,0.05);
  color: var(--text-color);
}

.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: var(--text-muted);
  border-radius: 0.75rem;
  transition: all 0.2s;
  font-weight: 500;
}

.nav-item:hover {
  background: rgba(255,255,255,0.5);
  color: var(--primary-color);
}

.nav-item.active {
  background: var(--primary-gradient);
  color: white;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.icon {
  font-size: 1.25rem;
  width: 24px;
  text-align: center;
}

.sidebar-footer {
  border-top: 1px solid rgba(0,0,0,0.05);
  padding-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
}

.username {
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  border-radius: 0.75rem;
  font-weight: 500;
  transition: all 0.2s;
  width: 100%;
}

.logout-btn:hover {
  background: rgba(239, 68, 68, 0.1);
}

.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.top-header {
  height: 60px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 2rem;
  /* background: rgba(255, 255, 255, 0.5); */
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}

/* Theme Toggle Switch */
.theme-toggle {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
  cursor: pointer;
}

.theme-toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
  z-index: 2;
}

input:checked + .slider {
  background-color: var(--primary-color);
}

input:checked + .slider:before {
  transform: translateX(24px);
}

.sun-icon {
  color: #f59e0b;
  font-size: 14px;
}

.moon-icon {
  color: #f1f5f9;
  font-size: 12px;
}

/* Language Dropdown */
.lang-select {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(0,0,0,0.1);
  background: var(--card-bg);
  color: var(--text-color);
  cursor: pointer;
  outline: none;
  font-size: 0.9rem;
}

.lang-select:focus {
  border-color: var(--primary-color);
}
</style>
