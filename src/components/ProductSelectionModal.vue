<script setup>
import { computed, ref } from 'vue'
import { useProductStore } from '../stores/product'
import { useI18n } from 'vue-i18n'
import BaseModal from './ui/BaseModal.vue'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps({
  show: Boolean
})
const emit = defineEmits(['close', 'select'])

const productStore = useProductStore()
const { t } = useI18n()
const searchQuery = ref('')
const quantities = ref({})

const filteredProducts = computed(() => {
  if (!searchQuery.value) return productStore.products
  return productStore.products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

const getQuantity = (productId) => {
  return quantities.value[productId] || 1
}

const updateQuantity = (productId, delta) => {
  const current = getQuantity(productId)
  const next = current + delta
  if (next >= 1) {
    quantities.value[productId] = next
  }
}

const handleSelect = (product) => {
  emit('select', { product, quantity: getQuantity(product.id) })
  // Reset quantity for next time
  quantities.value[product.id] = 1
}
</script>

<template>
  <BaseModal :show="show" :title="t('product.add_product')" @close="$emit('close')">
    <div class="product-selection">
      <input 
        v-model="searchQuery" 
        type="text" 
        :placeholder="t('common.search')" 
        class="search-input"
      />
      
      <div class="product-list">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="product-item"
        >
          <img :src="product.image" :alt="product.name" class="product-img">
          <div class="product-info">
            <h4>{{ product.name }}</h4>
            <p>{{ formatPrice(product.price) }}</p>
          </div>
          
          <div class="quantity-controls">
            <button class="qty-btn" @click.stop="updateQuantity(product.id, -1)">-</button>
            <span class="qty-display">{{ getQuantity(product.id) }}</span>
            <button class="qty-btn" @click.stop="updateQuantity(product.id, 1)">+</button>
          </div>

          <BaseButton class="add-btn" size="sm" @click="handleSelect(product)">
            <i class="bi bi-plus-lg"></i>
          </BaseButton>
        </div>
      </div>
    </div>
  </BaseModal>
</template>

<style scoped>
.product-selection {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-height: 60vh;
}
.search-input {
  padding: 0.75rem;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 0.5rem;
  width: 100%;
}
.product-list {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.product-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border: 1px solid rgba(0,0,0,0.05);
  border-radius: 0.5rem;
  transition: all 0.2s;
}
.product-item:hover {
  background: rgba(0,0,0,0.02);
}
.product-img {
  width: 40px;
  height: 40px;
  border-radius: 0.25rem;
  object-fit: cover;
}
.product-info {
  flex: 1;
}
.product-info h4 {
  margin: 0;
  font-size: 0.95rem;
}
.product-info p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}
.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(0,0,0,0.03);
  padding: 0.25rem;
  border-radius: 0.5rem;
}
.qty-btn {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: white;
  border-radius: 0.25rem;
  cursor: pointer;
  font-weight: bold;
  color: var(--primary-color);
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
.qty-display {
  font-size: 0.9rem;
  font-weight: 600;
  min-width: 20px;
  text-align: center;
}
.add-btn {
  padding: 0.25rem 0.75rem;
}
</style>
