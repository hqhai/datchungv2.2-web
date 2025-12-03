<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart'
import CartView from '../components/CartView.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseModal from '../components/ui/BaseModal.vue'
import BaseInput from '../components/ui/BaseInput.vue'

const cartStore = useCartStore()
const showCreateCartModal = ref(false)
const showRenameCartModal = ref(false)
const newCartName = ref('')
const editingCartId = ref(null)
const editingCartName = ref('')

const handleCreateCart = () => {
  cartStore.createCart(newCartName.value)
  newCartName.value = ''
  showCreateCartModal.value = false
}

const openRenameModal = (cart, event) => {
  event.stopPropagation() // Prevent switching cart when clicking edit
  editingCartId.value = cart.id
  editingCartName.value = cart.name
  showRenameCartModal.value = true
}

const handleRenameCart = () => {
  if (editingCartId.value && editingCartName.value) {
    cartStore.updateCart(editingCartId.value, editingCartName.value)
    showRenameCartModal.value = false
    editingCartId.value = null
    editingCartName.value = ''
  }
}
</script>

<template>
  <div class="carts-view">
    <div class="page-header">
      <h1>Shopping Carts</h1>
      <BaseButton @click="showCreateCartModal = true">New Cart</BaseButton>
    </div>

    <div class="carts-layout">
      <div class="carts-list glass-panel">
        <h3>Your Carts</h3>
        <ul>
          <li 
            v-for="cart in cartStore.carts" 
            :key="cart.id"
            :class="{ active: cart.id === cartStore.activeCartId }"
            @click="cartStore.switchCart(cart.id)"
          >
            <div class="cart-info">
              <span class="cart-name">{{ cart.name }}</span>
              <span class="cart-status" :class="cart.status">{{ cart.status }}</span>
            </div>
            <button class="edit-btn" @click="openRenameModal(cart, $event)" title="Rename">
              <i class="bi bi-pencil-square"></i>
            </button>
          </li>
        </ul>
      </div>
      
      <div class="cart-detail">
        <CartView />
      </div>
    </div>

    <!-- Create Cart Modal -->
    <BaseModal 
      :show="showCreateCartModal" 
      title="Create New Cart" 
      @close="showCreateCartModal = false"
    >
      <form @submit.prevent="handleCreateCart">
        <BaseInput 
          v-model="newCartName" 
          label="Cart Name" 
          placeholder="e.g. Lunch, Dinner, Party..." 
        />
        <div class="modal-actions">
          <BaseButton type="button" variant="secondary" @click="showCreateCartModal = false">Cancel</BaseButton>
          <BaseButton type="submit">Create</BaseButton>
        </div>
      </form>
    </BaseModal>

    <!-- Rename Cart Modal -->
    <BaseModal 
      :show="showRenameCartModal" 
      title="Rename Cart" 
      @close="showRenameCartModal = false"
    >
      <form @submit.prevent="handleRenameCart">
        <BaseInput 
          v-model="editingCartName" 
          label="New Cart Name" 
          required 
        />
        <div class="modal-actions">
          <BaseButton type="button" variant="secondary" @click="showRenameCartModal = false">Cancel</BaseButton>
          <BaseButton type="submit">Save</BaseButton>
        </div>
      </form>
    </BaseModal>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}
.page-header h1 {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
}

.carts-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 2rem;
  align-items: start;
}

.carts-list {
  padding: 1rem;
}

.carts-list h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.carts-list ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.carts-list li {
  padding: 0.75rem;
  border-radius: 0.5rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  transition: all 0.2s;
}

.carts-list li:hover {
  background: rgba(255,255,255,0.5);
}

.carts-list li.active {
  background: var(--primary-gradient);
  color: white;
}

.cart-status {
  font-size: 0.7rem;
  padding: 0.1rem 0.4rem;
  border-radius: 1rem;
  text-transform: uppercase;
  background: rgba(0,0,0,0.1);
}

.carts-list li.active .cart-status {
  background: rgba(255,255,255,0.2);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}

.cart-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
}

.edit-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  opacity: 0.5;
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: all 0.2s;
}

.edit-btn:hover {
  opacity: 1;
  background: rgba(0,0,0,0.05);
}

.carts-list li.active .edit-btn {
  color: white;
}

.carts-list li.active .edit-btn:hover {
  background: rgba(255,255,255,0.2);
}
</style>
