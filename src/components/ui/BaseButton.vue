<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary', // primary, secondary, danger
  },
  block: Boolean,
  type: {
    type: String,
    default: 'button'
  }
})
</script>

<template>
  <button :type="type" :class="['btn', `btn-${variant}`, { 'btn-block': block }]">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  font-size: 0.95rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  outline: none;
}

.btn-primary {
  background: var(--primary-gradient);
  color: white;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.8);
  color: var(--text-color);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.btn-secondary:hover {
  background: white;
  transform: translateY(-1px);
}

.btn-danger {
  background: #ef4444;
  color: white;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
}

.btn-danger:hover {
  background: #dc2626;
  transform: translateY(-2px);
}

.btn-block {
  width: 100%;
}
</style>
