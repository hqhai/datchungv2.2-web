<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '../stores/cart'
import { useI18n } from 'vue-i18n'
import BaseModal from './ui/BaseModal.vue'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps({
  show: Boolean
})
const emit = defineEmits(['close', 'select'])

const cartStore = useCartStore()
const { t } = useI18n()
const selectedCartId = ref(null)

const activeCarts = computed(() => cartStore.carts.filter(c => c.status === 'active'))

// Select the first active cart by default
if (activeCarts.value.length > 0) {
  selectedCartId.value = activeCarts.value[0].id
}

const handleSelect = () => {
  if (selectedCartId.value) {
    emit('select', selectedCartId.value)
    emit('close')
  }
}
</script>

<template>
  <BaseModal :show="show" :title="t('modal.select_cart')" @close="$emit('close')">
    <div class="cart-selection">
      <p>{{ t('modal.choose_cart') }}</p>
      <div class="cart-options">
        <label 
          v-for="cart in activeCarts" 
          :key="cart.id" 
          class="cart-option"
          :class="{ selected: selectedCartId === cart.id }"
        >
          <input 
            type="radio" 
            v-model="selectedCartId" 
            :value="cart.id" 
            name="cart-select"
          >
          <span class="cart-name">{{ cart.name }}</span>
          <span class="item-count">{{ cart.items.length }} {{ t('modal.items') }}</span>
        </label>
      </div>
      
      <div class="actions">
        <BaseButton type="button" variant="secondary" @click="$emit('close')">{{ t('common.cancel') }}</BaseButton>
        <BaseButton @click="handleSelect">{{ t('modal.add_to_cart') }}</BaseButton>
      </div>
    </div>
  </BaseModal>
</template>

<style scoped>
.cart-selection {
  padding: 0.5rem;
}
.cart-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.5rem 0;
}
.cart-option {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}
.cart-option:hover {
  background: rgba(0,0,0,0.02);
}
.cart-option.selected {
  border-color: var(--primary-color);
  background: rgba(99, 102, 241, 0.05);
}
.cart-name {
  font-weight: 600;
  flex: 1;
}
.item-count {
  color: var(--text-muted);
  font-size: 0.9rem;
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
</style>
