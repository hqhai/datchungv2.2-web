# API Reference - "Đặt Chung Đê"

## Table of Contents
1. [Store APIs](#1-store-apis)
2. [Component APIs](#2-component-apis)
3. [Utility Functions](#3-utility-functions)
4. [Events & Emits](#4-events--emits)

---

## 1. Store APIs

### 1.1. User Store (`useUserStore`)

#### State
```javascript
currentUser: Ref<User | null>
friends: Ref<User[]>
```

#### Actions

##### `login(username: string): void`
Logs in a user and saves to localStorage.

**Parameters:**
- `username` (string): Display name of the user

**Example:**
```javascript
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
userStore.login('John Doe')
```

##### `logout(): void`
Logs out the current user and clears localStorage.

**Example:**
```javascript
userStore.logout()
```

##### `addFriend(name: string): void`
Adds a new friend to the friends list.

**Parameters:**
- `name` (string): Friend's display name

**Example:**
```javascript
userStore.addFriend('Alice Nguyen')
```

##### `removeFriend(id: number): void`
Removes a friend from the list.

**Parameters:**
- `id` (number): Friend's unique ID

**Example:**
```javascript
userStore.removeFriend(1234567890)
```

---

### 1.2. Product Store (`useProductStore`)

#### State
```javascript
products: Ref<Product[]>
```

#### Actions

##### `addProduct(product: Product): void`
Adds a new product to the catalog.

**Parameters:**
- `product` (Product): Product object
  - `name` (string): Product name
  - `price` (number): Product price
  - `image` (string): Image URL or base64

**Example:**
```javascript
import { useProductStore } from '@/stores/product'

const productStore = useProductStore()
productStore.addProduct({
  name: 'Bubble Tea',
  price: 35000,
  image: 'data:image/png;base64,...'
})
```

##### `updateProduct(product: Product): void`
Updates an existing product.

**Parameters:**
- `product` (Product): Complete product object with updated fields

**Example:**
```javascript
productStore.updateProduct({
  id: 1234567890,
  name: 'Bubble Tea (Large)',
  price: 45000,
  image: '...'
})
```

##### `deleteProduct(id: number): void`
Deletes a product from the catalog.

**Parameters:**
- `id` (number): Product ID

**Example:**
```javascript
productStore.deleteProduct(1234567890)
```

---

### 1.3. Cart Store (`useCartStore`)

#### State
```javascript
carts: Ref<Cart[]>
activeCartId: Ref<number>
```

#### Getters
```javascript
activeCart: ComputedRef<Cart>  // Currently active cart
total: ComputedRef<number>      // Total price of active cart
```

#### Actions

##### `createCart(name?: string): void`
Creates a new cart and sets it as active.

**Parameters:**
- `name` (string, optional): Cart name (defaults to "Cart N")

**Example:**
```javascript
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
cartStore.createCart('Lunch Party')
```

##### `switchCart(cartId: number): void`
Switches to a different cart.

**Parameters:**
- `cartId` (number): ID of the cart to switch to

**Example:**
```javascript
cartStore.switchCart(1234567890)
```

##### `addToCart(product: Product, cartId?: number, buyerId?: number, quantity?: number): void`
Adds a product to the cart.

**Parameters:**
- `product` (Product): Product object
- `cartId` (number, optional): Target cart ID (defaults to active cart)
- `buyerId` (number | null, optional): User ID who ordered this item
- `quantity` (number, optional): Quantity to add (defaults to 1)

**Example:**
```javascript
cartStore.addToCart(
  { id: 1, name: 'Coffee', price: 25000, image: '...' },
  null,     // Use active cart
  1001,     // Alice's ID
  2         // Quantity
)
```

##### `updateBuyer(itemId: number, buyerId: number | null): void`
Assigns or updates the buyer for a cart item.

**Parameters:**
- `itemId` (number): Cart item ID
- `buyerId` (number | null): User ID of the buyer

**Example:**
```javascript
cartStore.updateBuyer(1234567890, 1001)
```

##### `updateItemQuantity(itemId: number, quantity: number): void`
Updates the quantity of an item in the cart. Auto-removes if quantity ≤ 0.

**Parameters:**
- `itemId` (number): Cart item ID
- `quantity` (number): New quantity

**Example:**
```javascript
cartStore.updateItemQuantity(1234567890, 3)
```

##### `removeItem(itemId: number): void`
Removes an item from the active cart.

**Parameters:**
- `itemId` (number): Cart item ID

**Example:**
```javascript
cartStore.removeItem(1234567890)
```

##### `markAsPaid(cartId: number): void`
Marks a cart as paid and moves it to history.

**Parameters:**
- `cartId` (number): Cart ID

**Example:**
```javascript
cartStore.markAsPaid(cartStore.activeCartId)
```

##### `updateCart(cartId: number, name: string): void`
Renames a cart.

**Parameters:**
- `cartId` (number): Cart ID
- `name` (string): New cart name

**Example:**
```javascript
cartStore.updateCart(1234567890, 'Dinner Party')
```

##### `hasUnassignedItems(cartId: number): boolean`
Checks if a cart has any items without assigned buyers.

**Parameters:**
- `cartId` (number): Cart ID

**Returns:**
- `boolean`: True if there are unassigned items

**Example:**
```javascript
if (cartStore.hasUnassignedItems(cartStore.activeCartId)) {
  alert('Please assign all items!')
}
```

---

### 1.4. Debt Store (`useDebtStore`)

#### State
```javascript
debts: Ref<Debt[]>
```

#### Actions

##### `addDebt(debtorId: number, creditorId: number, amount: number, description: string): void`
Creates a new debt record.

**Parameters:**
- `debtorId` (number): User who owes money
- `creditorId` (number): User who is owed money
- `amount` (number): Amount in VND
- `description` (string): Description of the debt

**Example:**
```javascript
import { useDebtStore } from '@/stores/debt'

const debtStore = useDebtStore()
debtStore.addDebt(
  1001,                    // Alice owes
  1002,                    // Bob
  50000,                   // 50,000 VND
  'Coffee x2'              // Description
)
```

##### `getBalance(userId: number): number`
Calculates the net balance for a user.

**Parameters:**
- `userId` (number): User ID

**Returns:**
- `number`: Net balance (positive = owed to user, negative = user owes)

**Example:**
```javascript
const aliceBalance = debtStore.getBalance(1001)
// Returns: -25000 (Alice owes 25,000 VND)
```

##### `getDebtsForUser(userId: number): Debt[]`
Gets all debt records involving a specific user.

**Parameters:**
- `userId` (number): User ID

**Returns:**
- `Debt[]`: Array of debt records

**Example:**
```javascript
const aliceDebts = debtStore.getDebtsForUser(1001)
// Returns: [{ debtorId: 1001, creditorId: 1002, amount: 25000, ... }]
```

---

### 1.5. Theme Store (`useThemeStore`)

#### State
```javascript
theme: Ref<'light' | 'dark'>
```

#### Actions

##### `toggleTheme(): void`
Toggles between light and dark mode.

**Example:**
```javascript
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
themeStore.toggleTheme()
```

---

### 1.6. Toast Store (`useToastStore`)

#### State
```javascript
toasts: Ref<Toast[]>
```

#### Actions

##### `success(message: string): void`
Shows a success toast notification.

**Parameters:**
- `message` (string): Toast message

**Example:**
```javascript
import { useToastStore } from '@/stores/toast'

const toastStore = useToastStore()
toastStore.success('Product added successfully!')
```

##### `error(message: string): void`
Shows an error toast notification.

**Parameters:**
- `message` (string): Error message

**Example:**
```javascript
toastStore.error('Failed to save product')
```

##### `info(message: string): void`
Shows an info toast notification.

**Parameters:**
- `message` (string): Info message

**Example:**
```javascript
toastStore.info('Feature coming soon!')
```

##### `remove(id: number): void`
Manually removes a toast from the queue.

**Parameters:**
- `id` (number): Toast ID

**Example:**
```javascript
toastStore.remove(1234567890)
```

---

## 2. Component APIs

### 2.1. ProductTable Component

#### Props
```typescript
{
  products: Product[]  // Array of products to display
}
```

#### Events
```typescript
{
  'add-to-cart': { product: Product, quantity: number }
  'edit': Product
}
```

#### Usage Example
```vue
<ProductTable 
  :products="productStore.products"
  @add-to-cart="handleAddToCart"
  @edit="handleEdit"
/>
```

---

### 2.2. CartView Component

#### Props
None (uses `useCartStore` internally)

#### Events
None (fully self-contained)

#### Usage Example
```vue
<CartView />
```

---

### 2.3. ProductSelectionModal Component

#### Props
```typescript
{
  show: boolean  // Controls modal visibility
}
```

#### Events
```typescript
{
  'close': void
  'select': { product: Product, quantity: number }
}
```

#### Usage Example
```vue
<ProductSelectionModal
  :show="showModal"
  @close="showModal = false"
  @select="handleProductSelect"
/>
```

---

### 2.4. AddProductModal Component

#### Props
```typescript
{
  show: boolean           // Controls modal visibility
  productToEdit?: Product // Product to edit (optional)
}
```

#### Events
```typescript
{
  'close': void
  'add': Product    // New product
  'update': Product // Updated product
}
```

#### Usage Example
```vue
<AddProductModal
  :show="showModal"
  :product-to-edit="editingProduct"
  @close="showModal = false"
  @add="handleAddProduct"
  @update="handleUpdateProduct"
/>
```

---

### 2.5. SelectCartModal Component

#### Props
```typescript
{
  show: boolean  // Controls modal visibility
}
```

#### Events
```typescript
{
  'close': void
  'select': number  // Selected cart ID
}
```

#### Usage Example
```vue
<SelectCartModal
  :show="showModal"
  @close="showModal = false"
  @select="handleCartSelect"
/>
```

---

### 2.6. Base Components (UI)

#### BaseButton
```typescript
Props: {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
}
```

#### BaseInput
```typescript
Props: {
  modelValue: string | number
  label?: string
  type?: string
  placeholder?: string
  required?: boolean
}

Events: {
  'update:modelValue': string | number
}
```

#### BaseModal
```typescript
Props: {
  show: boolean
  title: string
}

Events: {
  'close': void
}
```

#### BaseCard
```typescript
Props: {
  title?: string
}
```

---

## 3. Utility Functions

### 3.1. Currency Formatting
```javascript
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { 
    style: 'currency', 
    currency: 'VND' 
  }).format(price)
}

// Example usage
formatPrice(35000)  // Returns: "35.000 ₫"
```

### 3.2. Date Formatting
```javascript
const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString('vi-VN')
}

// Example usage
formatDate('2025-12-03T13:14:50+07:00')  // Returns: "3/12/2025"
```

---

## 4. Events & Emits

### 4.1. Common Event Patterns

#### Product Selection
```javascript
emit('add-to-cart', { 
  product: Product, 
  quantity: number 
})
```

#### Modal Closing
```javascript
emit('close')
```

#### Form Submission
```javascript
emit('add', product)
emit('update', product)
```

#### Cart Selection
```javascript
emit('select', cartId)
```

---

## 5. i18n Translation API

### 5.1. Using Translations
```vue
<script setup>
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
</script>

<template>
  <h1>{{ t('dashboard.title') }}</h1>
  <p>{{ t('cart.empty') }}</p>
</template>
```

### 5.2. Switching Language
```javascript
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
locale.value = 'en'  // Switch to English
locale.value = 'vi'  // Switch to Vietnamese
```

### 5.3. Available Translation Keys
See `src/i18n/index.js` for complete list.

Common keys:
- `menu.*` - Navigation menu items
- `common.*` - Buttons, actions
- `cart.*` - Cart-related text
- `product.*` - Product-related text
- `dashboard.*` - Dashboard text
- `friends.*` - Friends management text

---

## 6. Router API

### 6.1. Programmatic Navigation
```javascript
import { useRouter } from 'vue-router'

const router = useRouter()
router.push('/dashboard')
router.push({ path: '/carts', query: { id: 123 } })
```

### 6.2. Current Route
```javascript
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.path)      // "/dashboard"
console.log(route.params)    // {}
console.log(route.query)     // { id: "123" }
```

---

*API Reference version: 1.0*  
*Last updated: 2025-12-03*
