<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'
import FriendCard from '../components/FriendCard.vue'
import ProductTable from '../components/ProductTable.vue'
import CartView from '../components/CartView.vue'
import DebtDashboard from '../components/DebtDashboard.vue'
import AddProductModal from '../components/AddProductModal.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseModal from '../components/ui/BaseModal.vue'
import BaseInput from '../components/ui/BaseInput.vue'

const router = useRouter()
const userStore = useUserStore()
const productStore = useProductStore()
const cartStore = useCartStore()

const showAddFriendModal = ref(false)
const showAddProductModal = ref(false)
const newFriendName = ref('')

onMounted(() => {
  if (!userStore.currentUser) {
    router.push('/login')
  }
})

const handleAddFriend = () => {
  if (newFriendName.value.trim()) {
    userStore.addFriend(newFriendName.value)
    newFriendName.value = ''
    showAddFriendModal.value = false
  }
}

const handleAddProduct = (product) => {
  productStore.addProduct(product)
}

const handleAddToCart = (product) => {
  cartStore.addToCart(product)
}
</script>

<template>
  <main v-if="userStore.currentUser">
    <header class="header">
      <div>
        <h1 class="text-gradient">Hello, {{ userStore.currentUser.name }}</h1>
        <p>Ready to shop together?</p>
      </div>
      <BaseButton @click="userStore.logout(); router.push('/login')" variant="secondary">Logout</BaseButton>
    </header>

    <section class="friends-section">
      <div class="section-header">
        <h2>Your Friends</h2>
        <BaseButton @click="showAddFriendModal = true">Add Friend</BaseButton>
      </div>
      
      <div class="friends-grid">
        <FriendCard 
          v-for="friend in userStore.friends" 
          :key="friend.id" 
          :friend="friend" 
        />
      </div>
    </section>

    <div class="main-content">
      <div class="left-column">
        <section class="products-section">
          <div class="section-header">
            <h2>Product Catalog</h2>
            <BaseButton @click="showAddProductModal = true">Add Product</BaseButton>
          </div>
          
          <ProductTable :products="productStore.products" @add-to-cart="handleAddToCart" />
        </section>
      </div>

      <div class="right-column">
        <CartView />
      </div>
    </div>
    
    <DebtDashboard />

    <!-- Add Friend Modal -->
    <BaseModal 
      :show="showAddFriendModal" 
      title="Add New Friend" 
      @close="showAddFriendModal = false"
    >
      <form @submit.prevent="handleAddFriend">
        <BaseInput 
          v-model="newFriendName" 
          label="Friend's Name" 
          placeholder="Enter name" 
          required 
        />
        <div class="modal-actions">
          <BaseButton type="button" variant="secondary" @click="showAddFriendModal = false">Cancel</BaseButton>
          <BaseButton type="submit">Add Friend</BaseButton>
        </div>
      </form>
    </BaseModal>

    <!-- Add Product Modal -->
    <AddProductModal 
      :show="showAddProductModal"
      @close="showAddProductModal = false"
      @add="handleAddProduct"
    />
  </main>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}
.header h1 {
  margin: 0;
  font-size: 2.5rem;
  font-weight: 800;
}
.header p {
  margin: 0.5rem 0 0;
  color: var(--text-muted);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}
.section-header h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-color);
}

.friends-section {
  margin-bottom: 3rem;
}

.friends-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2rem;
  align-items: start;
}

@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
  }
}

.products-section {
  margin-bottom: 3rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}
</style>
