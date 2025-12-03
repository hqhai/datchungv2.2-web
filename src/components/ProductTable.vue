<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps({
  products: Array
})

const emit = defineEmits(['add-to-cart', 'edit'])
const { t } = useI18n()

const currentPage = ref(1)
const itemsPerPage = 5

const totalPages = computed(() => Math.ceil(props.products.length / itemsPerPage))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return props.products.slice(start, start + itemsPerPage)
})

const quantities = ref({})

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

const handleAddClick = (product) => {
  emit('add-to-cart', { product, quantity: getQuantity(product.id) })
  quantities.value[product.id] = 1 // Reset
}


const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}
</script>

<template>
  <div class="product-table-container glass-panel">
    <table class="product-table">
      <thead>
        <tr>
          <th>{{ t('product.image') }}</th>
          <th>{{ t('product.name') }}</th>
          <th>{{ t('product.price') }}</th>
          <th>{{ t('product.action') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in paginatedProducts" :key="product.id">
          <td>
            <img :src="product.image" :alt="product.name" class="product-img">
          </td>
          <td>{{ product.name }}</td>
          <td class="price">{{ formatPrice(product.price) }}</td>
          <td>
            <div class="actions">
              <div class="qty-controls">
                <button class="qty-btn small" @click="updateQuantity(product.id, -1)">-</button>
                <span class="qty">{{ getQuantity(product.id) }}</span>
                <button class="qty-btn small" @click="updateQuantity(product.id, 1)">+</button>
              </div>
              <BaseButton variant="primary" class="sm-btn" @click="handleAddClick(product)">
                <i class="bi bi-cart-plus"></i> {{ t('common.add') }}
              </BaseButton>
              <button class="edit-btn" @click="$emit('edit', product)" :title="t('common.edit')">
                <i class="bi bi-pencil-square"></i>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div class="pagination" v-if="totalPages > 1">
      <button 
        :disabled="currentPage === 1" 
        @click="currentPage--"
        class="page-btn"
      >&lt;</button>
      <span>Page {{ currentPage }} of {{ totalPages }}</span>
      <button 
        :disabled="currentPage === totalPages" 
        @click="currentPage++"
        class="page-btn"
      >&gt;</button>
    </div>
  </div>
</template>

<style scoped>
.product-table-container {
  padding: 1rem;
  overflow-x: auto;
  background: rgba(255, 255, 255, 0.6);
}
.product-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 500px;
}
th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid rgba(0,0,0,0.05);
}
th {
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
}
.product-img {
  width: 50px;
  height: 50px;
  border-radius: 0.5rem;
  object-fit: cover;
  box-shadow: var(--shadow-sm);
}
.price {
  font-weight: 600;
  color: var(--primary-color);
}
.sm-btn {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
  color: var(--text-muted);
  font-size: 0.9rem;
}
.page-btn {
  background: white;
  border: 1px solid rgba(0,0,0,0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s;
}
.page-btn:hover:not(:disabled) {
  background: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}
.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.edit-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  color: var(--text-muted);
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: all 0.2s;
}
.edit-btn:hover {
  color: var(--primary-color);
  background: rgba(0,0,0,0.05);
}
.qty-controls {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: rgba(255,255,255,0.5);
  padding: 0.1rem;
  border-radius: 0.25rem;
  margin-right: 0.5rem;
}
.qty-btn.small {
  width: 20px;
  height: 20px;
  font-size: 0.8rem;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0,0,0,0.1);
  background: white;
  border-radius: 0.25rem;
  cursor: pointer;
}
.qty {
  font-size: 0.9rem;
  font-weight: 600;
  min-width: 1.5rem;
  text-align: center;
}
</style>
