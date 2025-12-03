<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'
import { useDebtStore } from '../stores/debt'
import { useToastStore } from '../stores/toast'
import BaseButton from './ui/BaseButton.vue'
import BaseCard from './ui/BaseCard.vue'
import ProductSelectionModal from './ProductSelectionModal.vue'

import { useI18n } from 'vue-i18n'

const cartStore = useCartStore()
const userStore = useUserStore()
const debtStore = useDebtStore()
const toastStore = useToastStore()
const { t } = useI18n()

const payerId = ref(null)
const showAddProductModal = ref(false)

const buyers = computed(() => {
  if (!userStore.currentUser) return []
  return [userStore.currentUser, ...userStore.friends]
})

// Set default payer to current user
if (userStore.currentUser) {
  payerId.value = userStore.currentUser.id
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

const handleAddProduct = ({ product, quantity }) => {
  const user = userStore.currentUser
  const cart = cartStore.activeCart

  if (!user) {
    toastStore.error('Error: You are not logged in. Please log in again.')
    return
  }

  if (!cart) {
    // Attempt auto-fix
    if (cartStore.carts.length > 0) {
      cartStore.switchCart(cartStore.carts[0].id)
      // Retry
      if (cartStore.activeCart) {
        cartStore.addToCart(product, cartStore.activeCart.id, user.id, quantity)
        toastStore.success(`Added ${quantity} x ${product.name} to cart (Auto-fixed)`)
        showAddProductModal.value = false
        return
      }
    }
    toastStore.error('Error: No active cart found. Please create a cart.')
    return
  }

  // Success path
  cartStore.addToCart(product, cart.id, user.id, quantity)
  showAddProductModal.value = false
  toastStore.success(`Added ${quantity} x ${product.name} to cart`)
}

const handleRemoveItem = (item) => {
  if (confirm(`Remove ${item.product.name} from cart?`)) {
    cartStore.removeItem(item.id)
    toastStore.success(`Removed ${item.product.name} from cart`)
  }
}

const handleCheckout = () => {
  if (!payerId.value || !cartStore.activeCart) return

  // Validation: Check for unassigned items
  if (cartStore.hasUnassignedItems(cartStore.activeCartId)) {
    toastStore.error('Cannot checkout: Some items are not assigned to any buyer.')
    return
  }

  cartStore.activeCart.items.forEach(item => {
    const amount = item.product.price * item.quantity
    
    if (item.buyerId) {
      // Specific buyer
      if (item.buyerId !== payerId.value) {
        debtStore.addDebt(
          item.buyerId, 
          payerId.value, 
          amount, 
          `${item.product.name} (x${item.quantity})`
        )
      }
    } else {
      // Shared item - split equally (Should not happen if validation passes, but kept for safety)
      const users = [userStore.currentUser, ...userStore.friends]
      const share = amount / users.length
      
      users.forEach(user => {
        if (user.id !== payerId.value) {
          debtStore.addDebt(
            user.id,
            payerId.value,
            share,
            `Shared: ${item.product.name} (x${item.quantity})`
          )
        }
      })
    }
  })

  // Mark cart as paid
  cartStore.markAsPaid(cartStore.activeCartId)
  toastStore.success('Checkout successful! Cart moved to history.')
}
</script>

<template>
  <BaseCard class="cart-container" v-if="cartStore.activeCart">
    <div class="cart-header">
      <div class="header-left">
        <h2>{{ cartStore.activeCart.name }}</h2>
        <span class="status-badge" :class="cartStore.activeCart.status">{{ cartStore.activeCart.status }}</span>
      </div>
      <BaseButton 
        v-if="cartStore.activeCart.status === 'active'" 
        size="sm" 
        @click="showAddProductModal = true"
      >+ {{ t('common.add') }}</BaseButton>
    </div>

    <div v-if="cartStore.activeCart.items.length === 0" class="empty-cart">
      <p>{{ t('cart.empty') }}</p>
    </div>

    <div v-else class="cart-items">
      <div v-for="item in cartStore.activeCart.items" :key="item.id" class="cart-item">
        <img :src="item.product.image" :alt="item.product.name" class="item-img">
        
        <div class="item-details">
          <h3>{{ item.product.name }}</h3>
          <div class="price-qty">
            <span class="price">{{ formatPrice(item.product.price) }}</span>
            <div class="qty-controls" v-if="cartStore.activeCart.status === 'active'">
              <button class="qty-btn small" @click="cartStore.updateItemQuantity(item.id, item.quantity - 1)">-</button>
              <span class="qty">{{ item.quantity }}</span>
              <button class="qty-btn small" @click="cartStore.updateItemQuantity(item.id, item.quantity + 1)">+</button>
            </div>
            <span v-else>x {{ item.quantity }}</span>
          </div>
        </div>

        <div class="item-actions" v-if="cartStore.activeCart.status === 'active'">
          <select 
            :value="item.buyerId" 
            @change="cartStore.updateBuyer(item.id, $event.target.value ? Number($event.target.value) : null)"
            class="buyer-select"
            :class="{ 'unassigned': item.buyerId === null }"
          >
            <option :value="null">{{ t('cart.select_buyer') }}</option>
            <option v-for="buyer in buyers" :key="buyer.id" :value="buyer.id">
              {{ buyer.name }}
            </option>
          </select>
          
          <button @click="handleRemoveItem(item)" class="remove-btn">
            <i class="bi bi-trash"></i>
          </button>
        </div>
        <div class="item-actions" v-else>
           <span class="buyer-label">
             {{ item.buyerId ? buyers.find(b => b.id === item.buyerId)?.name : t('cart.unassigned') }}
           </span>
        </div>
      </div>
    </div>

    <div class="cart-footer" v-if="cartStore.activeCart.items.length > 0">
      <div class="payer-section" v-if="cartStore.activeCart.status === 'active'">
        <label>{{ t('cart.paid_by') }}:</label>
        <select v-model="payerId" class="payer-select">
          <option v-for="buyer in buyers" :key="buyer.id" :value="buyer.id">
            {{ buyer.name }}
          </option>
        </select>
      </div>

      <div class="total">
        <span>{{ t('cart.total') }}:</span>
        <span class="total-price">{{ formatPrice(cartStore.total) }}</span>
      </div>
      <BaseButton block @click="handleCheckout" v-if="cartStore.activeCart.status === 'active'">{{ t('cart.checkout') }}</BaseButton>
    </div>
  </BaseCard>
  <div v-else class="no-cart-selected">
    <p>{{ t('cart.title') }}</p>
  </div>

  <ProductSelectionModal 
    :show="showAddProductModal"
    @close="showAddProductModal = false"
    @select="handleAddProduct"
  />
</template>

<style scoped>
.cart-container {
  position: sticky;
  top: 2rem;
  max-height: calc(100vh - 4rem);
  display: flex;
  flex-direction: column;
}
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid rgba(0,0,0,0.05);
  padding-bottom: 1rem;
}
.cart-header h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}
.status-badge {
  padding: 0.25rem 0.6rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}
.status-badge.active {
  background: #10b981;
  color: white;
}
.status-badge.paid {
  background: var(--text-muted);
  color: white;
}

.empty-cart {
  text-align: center;
  color: var(--text-muted);
  padding: 2rem 0;
}
.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-y: auto;
  padding-right: 0.5rem;
  flex: 1;
}
.cart-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(255, 255, 255, 0.5);
  padding: 0.75rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(255,255,255,0.5);
}
.item-img {
  width: 50px;
  height: 50px;
  border-radius: 0.5rem;
  object-fit: cover;
}
.item-details {
  flex: 1;
}
.item-details h3 {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
}
.price {
  margin: 0.25rem 0 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}
.item-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}
.buyer-select {
  padding: 0.25rem;
  border-radius: 0.25rem;
  border: 1px solid rgba(0,0,0,0.1);
  font-size: 0.8rem;
  max-width: 110px;
  background: rgba(255,255,255,0.8);
}
.buyer-label {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
}
.remove-btn {
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
  padding: 0;
  opacity: 0.7;
  transition: opacity 0.2s;
}
.remove-btn:hover {
  opacity: 1;
}
.cart-footer {
  margin-top: 1.5rem;
  border-top: 1px solid rgba(0,0,0,0.05);
  padding-top: 1rem;
}
.payer-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}
.payer-select {
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(0,0,0,0.1);
  background: white;
}
.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-weight: 700;
  font-size: 1.1rem;
}
.total-price {
  color: var(--primary-color);
}
.no-cart-selected {
  text-align: center;
  color: var(--text-muted);
  padding: 2rem;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.buyer-select.unassigned {
  border-color: #ef4444;
  background-color: #fef2f2;
}
.price-qty {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.25rem;
}
.qty-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255,255,255,0.5);
  padding: 0.1rem;
  border-radius: 0.25rem;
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
