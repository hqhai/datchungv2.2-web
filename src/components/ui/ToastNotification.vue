<script setup>
import { useToastStore } from '../../stores/toast'
import { storeToRefs } from 'pinia'

const toastStore = useToastStore()
const { toasts } = storeToRefs(toastStore)
</script>

<template>
  <div class="toast-container">
    <transition-group name="toast">
      <div 
        v-for="toast in toasts" 
        :key="toast.id" 
        class="toast"
        :class="toast.type"
      >
        <i class="bi" :class="{
          'bi-check-circle-fill': toast.type === 'success',
          'bi-exclamation-circle-fill': toast.type === 'error',
          'bi-info-circle-fill': toast.type === 'info'
        }"></i>
        <span class="message">{{ toast.message }}</span>
        <button class="close-btn" @click="toastStore.remove(toast.id)">
          <i class="bi bi-x"></i>
        </button>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.toast-container {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.toast {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: 0.75rem;
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 300px;
  max-width: 400px;
  border-left: 4px solid transparent;
  backdrop-filter: blur(10px);
}

.toast.success {
  border-left-color: #10b981;
  background: rgba(255, 255, 255, 0.95);
}
.toast.success i { color: #10b981; }

.toast.error {
  border-left-color: #ef4444;
  background: rgba(255, 255, 255, 0.95);
}
.toast.error i { color: #ef4444; }

.toast.info {
  border-left-color: #3b82f6;
  background: rgba(255, 255, 255, 0.95);
}
.toast.info i { color: #3b82f6; }

.message {
  flex: 1;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-color);
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-muted);
  padding: 0;
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.close-btn:hover {
  opacity: 1;
}

/* Transitions */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
