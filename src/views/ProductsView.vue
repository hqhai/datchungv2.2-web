<script setup>
import { ref, computed } from 'vue'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'
import { useToastStore } from '../stores/toast'
import { useI18n } from 'vue-i18n'
import ProductTable from '../components/ProductTable.vue'
import AddProductModal from '../components/AddProductModal.vue'
import SelectCartModal from '../components/SelectCartModal.vue'
import BaseButton from '../components/ui/BaseButton.vue'

const productStore = useProductStore()
const cartStore = useCartStore()
const toastStore = useToastStore()
const { t } = useI18n()
const showAddProductModal = ref(false)
const showSelectCartModal = ref(false)
const editingProduct = ref(null)
const productToAdd = ref(null)
const quantityToAdd = ref(1)

const activeCarts = computed(() => cartStore.carts.filter(c => c.status === 'active'))

const handleAddProduct = (product) => {
  productStore.addProduct(product)
  toastStore.success(`Product added: ${product.name}`)
}

const handleUpdateProduct = (product) => {
  productStore.updateProduct(product)
  toastStore.success(`Product updated: ${product.name}`)
}

const handleEditProduct = (product) => {
  editingProduct.value = product
  showAddProductModal.value = true
}

const handleCloseModal = () => {
  showAddProductModal.value = false
  editingProduct.value = null
}

const handleAddToCartClick = ({ product, quantity }) => {
  if (activeCarts.value.length > 1) {
    productToAdd.value = product
    quantityToAdd.value = quantity
    showSelectCartModal.value = true
  } else if (activeCarts.value.length === 1) {
    cartStore.addToCart(product, activeCarts.value[0].id, null, quantity)
    toastStore.success(`Added ${quantity} x ${product.name} to ${activeCarts.value[0].name}`)
  } else {
    toastStore.error('No active carts available. Please create one first.')
  }
}

const handleCartSelected = (cartId) => {
  if (productToAdd.value) {
    cartStore.addToCart(productToAdd.value, cartId, null, quantityToAdd.value)
    toastStore.success('Added to cart!')
    productToAdd.value = null
    quantityToAdd.value = 1
  }
}
</script>

<template>
  <div class="products-view">
    <div class="page-header">
      <h1>{{ t('product.title') }}</h1>
      <BaseButton @click="showAddProductModal = true">{{ t('product.add_product') }}</BaseButton>
    </div>

    <ProductTable 
      :products="productStore.products" 
      @add-to-cart="handleAddToCartClick" 
      @edit="handleEditProduct"
    />

    <AddProductModal 
      :show="showAddProductModal"
      :product-to-edit="editingProduct"
      @close="handleCloseModal"
      @add="handleAddProduct"
      @update="handleUpdateProduct"
    />

    <SelectCartModal 
      :show="showSelectCartModal"
      @close="showSelectCartModal = false"
      @select="handleCartSelected"
    />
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
</style>
