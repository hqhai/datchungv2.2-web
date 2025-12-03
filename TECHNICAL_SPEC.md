# Đặc Tả Kỹ Thuật - "Đặt Chung Đê"

## 1. Kiến Trúc Tổng Quan

### 1.1. Tech Stack
```
- Framework: Vue.js 3 (Composition API)
- Build Tool: Vite 7.2.6
- State Management: Pinia
- Routing: Vue Router
- Internationalization: vue-i18n@9
- Charts: Chart.js + vue-chartjs
- Icons: Bootstrap Icons
- Persistence: LocalStorage
```

### 1.2. Cấu Trúc Thư Mục
```
src/
├── assets/              # Static assets (images, fonts)
├── components/          # Vue components
│   ├── ui/             # Base UI components
│   │   ├── BaseButton.vue
│   │   ├── BaseCard.vue
│   │   ├── BaseInput.vue
│   │   ├── BaseModal.vue
│   │   └── ToastNotification.vue
│   ├── AddProductModal.vue
│   ├── CartView.vue
│   ├── DebtDashboard.vue
│   ├── FriendCard.vue
│   ├── ProductSelectionModal.vue
│   ├── ProductTable.vue
│   └── SelectCartModal.vue
├── i18n/               # Internationalization
│   └── index.js        # Language definitions
├── layouts/            # Layout components
│   └── MainLayout.vue  # Main app layout
├── router/             # Vue Router config
│   └── index.js
├── stores/             # Pinia stores
│   ├── cart.js         # Cart state management
│   ├── debt.js         # Debt tracking
│   ├── product.js      # Product catalog
│   ├── theme.js        # Theme switching
│   ├── toast.js        # Toast notifications
│   └── user.js         # User & friends
├── views/              # Page components
│   ├── CartManagerView.vue
│   ├── DashboardView.vue
│   ├── FriendsView.vue
│   ├── HomeView.vue
│   ├── LoginView.vue
│   └── ProductsView.vue
├── App.vue             # Root component
├── main.js             # App entry point
└── style.css           # Global styles
```

---

## 2. Data Models (Schema)

### 2.1. User Model
```javascript
{
  id: Number,           // Unique identifier (timestamp)
  name: String,         // User display name
  avatar: String        // Avatar URL (pravatar.cc)
}
```

### 2.2. Product Model
```javascript
{
  id: Number,           // Unique identifier (timestamp)
  name: String,         // Product name
  price: Number,        // Price in VND
  image: String         // Base64 string or URL
}
```

### 2.3. Cart Model
```javascript
{
  id: Number,           // Unique identifier (timestamp)
  name: String,         // Cart name (e.g., "Lunch", "Dinner")
  status: String,       // 'active' | 'paid'
  items: Array<CartItem>,
  createdAt: String     // ISO 8601 timestamp
}
```

### 2.4. CartItem Model
```javascript
{
  id: Number,           // Unique identifier (timestamp)
  product: Product,     // Full product object
  quantity: Number,     // Quantity of this product
  buyerId: Number|null  // User ID who ordered this item
}
```

### 2.5. Debt Model
```javascript
{
  id: Number,           // Unique identifier (timestamp)
  debtorId: Number,     // User who owes money
  creditorId: Number,   // User who is owed money
  amount: Number,       // Amount in VND
  description: String,  // Description of the debt
  date: String          // ISO 8601 timestamp
}
```

---

## 3. State Management (Pinia Stores)

### 3.1. User Store (`stores/user.js`)
**State:**
- `currentUser: Ref<User|null>` - Currently logged in user
- `friends: Ref<User[]>` - List of friends

**Actions:**
- `login(username: String)` - Log in user
- `logout()` - Log out user
- `addFriend(name: String)` - Add a new friend
- `removeFriend(id: Number)` - Remove a friend

**Persistence:**
- `currentUser` saved to `localStorage.currentUser`

---

### 3.2. Product Store (`stores/product.js`)
**State:**
- `products: Ref<Product[]>` - List of all products

**Actions:**
- `addProduct(product: Product)` - Add new product
- `updateProduct(product: Product)` - Update existing product
- `deleteProduct(id: Number)` - Delete product

**Persistence:**
- Products stored in memory (not persisted currently)

---

### 3.3. Cart Store (`stores/cart.js`)
**State:**
- `carts: Ref<Cart[]>` - List of all carts
- `activeCartId: Ref<Number>` - ID of currently active cart

**Getters:**
- `activeCart: ComputedRef<Cart>` - Currently active cart object
- `total: ComputedRef<Number>` - Total price of active cart

**Actions:**
- `createCart(name: String)` - Create new cart
- `switchCart(cartId: Number)` - Switch to different cart
- `addToCart(product, cartId, buyerId, quantity)` - Add item to cart
- `updateBuyer(itemId, buyerId)` - Assign buyer to item
- `updateItemQuantity(itemId, quantity)` - Update item quantity
- `removeItem(itemId)` - Remove item from cart
- `markAsPaid(cartId)` - Mark cart as paid
- `updateCart(cartId, name)` - Rename cart
- `hasUnassignedItems(cartId)` - Check for unassigned items

**Persistence:**
- `carts` saved to `localStorage.carts`
- `activeCartId` saved to `localStorage.activeCartId`

---

### 3.4. Debt Store (`stores/debt.js`)
**State:**
- `debts: Ref<Debt[]>` - List of all debt records

**Actions:**
- `addDebt(debtorId, creditorId, amount, description)` - Create debt record
- `getBalance(userId)` - Calculate net balance for a user
- `getDebtsForUser(userId)` - Get all debts involving a user

**Persistence:**
- `debts` saved to `localStorage.debts`

**Business Logic:**
```javascript
getBalance(userId) {
  let balance = 0
  debts.forEach(debt => {
    if (debt.creditorId === userId) balance += debt.amount  // Money owed to user
    if (debt.debtorId === userId) balance -= debt.amount    // Money user owes
  })
  return balance
}
```

---

### 3.5. Theme Store (`stores/theme.js`)
**State:**
- `theme: Ref<String>` - Current theme ('light' | 'dark')

**Actions:**
- `toggleTheme()` - Switch between light and dark mode

**Persistence:**
- `theme` saved to `localStorage.theme`

**Implementation:**
- Updates `document.documentElement.setAttribute('data-theme', value)`
- CSS variables read from `[data-theme="dark"]` selector

---

### 3.6. Toast Store (`stores/toast.js`)
**State:**
- `toasts: Ref<Toast[]>` - Queue of active toasts

**Actions:**
- `success(message)` - Show success toast
- `error(message)` - Show error toast
- `info(message)` - Show info toast
- `remove(id)` - Remove toast from queue

**Auto-dismiss:** Toasts auto-remove after 3000ms

---

## 4. Routing Configuration

```javascript
routes: [
  { path: '/login', component: LoginView },
  { 
    path: '/', 
    component: MainLayout,
    children: [
      { path: '', redirect: '/dashboard' },
      { path: '/dashboard', component: DashboardView },
      { path: '/friends', component: FriendsView },
      { path: '/products', component: ProductsView },
      { path: '/carts', component: CartManagerView }
    ]
  }
]
```

**Navigation Guards:**
- Currently no auth guards (simplified for prototype)
- Future: Add `requiresAuth` meta field

---

## 5. Internationalization (i18n)

### 5.1. Supported Languages
- **Vietnamese (vi)** - Default
- **English (en)** - Secondary

### 5.2. Translation Keys Structure
```javascript
{
  menu: { dashboard, friends, products, carts, logout },
  common: { welcome, add, edit, delete, cancel, save, create, search },
  cart: { title, new_cart, empty, total, checkout, paid_by, select_buyer },
  product: { title, add_product, name, price, image, action, edit_product },
  modal: { select_cart, choose_cart, items, add_to_cart },
  dashboard: { title, balance_overview, debt_details, user, balance, status },
  friends: { title, add_friend, friend_name, enter_name }
}
```

### 5.3. Usage in Components
```vue
<script setup>
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
</script>

<template>
  <h1>{{ t('dashboard.title') }}</h1>
  <select v-model="locale">
    <option value="en">English</option>
    <option value="vi">Tiếng Việt</option>
  </select>
</template>
```

---

## 6. UI/UX Design System

### 6.1. Color Palette
```css
--primary-color: #6366f1;      /* Indigo */
--primary-gradient: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
--secondary-color: #ec4899;    /* Pink */
--bg-color: #f0f4f8;           /* Light gray */
--text-color: #1e293b;         /* Dark gray */
--text-muted: #64748b;         /* Muted gray */
```

### 6.2. Dark Mode Colors
```css
[data-theme="dark"] {
  --bg-color: #0f172a;
  --text-color: #f1f5f9;
  --text-muted: #94a3b8;
  --card-bg: rgba(30, 41, 59, 0.7);
}
```

### 6.3. Glassmorphism Effect
```css
.glass-panel {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

### 6.4. Typography
- **Font Family:** Inter (Google Fonts)
- **Weights:** 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)

---

## 7. Key Business Logic Flows

### 7.1. Checkout Flow
```javascript
// CartView.vue - handleCheckout()
1. Validate: Check if payer is selected
2. Validate: Check if all items have assigned buyers
3. For each cart item:
   a. Calculate: amount = price × quantity
   b. If item.buyerId ≠ payerId:
      - Create debt record: buyer owes payer
4. Update cart status to 'paid'
5. Show success toast
```

### 7.2. Add to Cart with Quantity
```javascript
// ProductsView.vue - handleAddToCartClick()
1. User selects product and quantity
2. If multiple active carts exist:
   - Show SelectCartModal
3. Else if one active cart:
   - Add directly to cart
4. Else:
   - Show error: "No active carts"
5. Show success toast
```

### 7.3. Balance Calculation
```javascript
// stores/debt.js - getBalance()
FOR each debt record:
  IF debt.creditorId === userId THEN
    balance += debt.amount    // User is owed money
  IF debt.debtorId === userId THEN
    balance -= debt.amount    // User owes money
RETURN balance
```

---

## 8. Data Persistence Strategy

### 8.1. LocalStorage Keys
```javascript
{
  'currentUser': JSON<User>,
  'carts': JSON<Cart[]>,
  'activeCartId': Number,
  'debts': JSON<Debt[]>,
  'theme': String
}
```

### 8.2. Watch & Auto-Save Pattern
```javascript
// Example from cart.js
watch(carts, (newCarts) => {
  localStorage.setItem('carts', JSON.stringify(newCarts))
}, { deep: true })
```

### 8.3. Initialization Pattern
```javascript
const savedCarts = localStorage.getItem('carts')
const carts = ref(savedCarts ? JSON.parse(savedCarts) : DEFAULT_VALUE)
```

---

## 9. Component Communication Patterns

### 9.1. Props Down, Events Up
```vue
<!-- Parent: ProductsView.vue -->
<ProductTable 
  :products="productStore.products"
  @add-to-cart="handleAddToCartClick"
  @edit="handleEditProduct"
/>

<!-- Child: ProductTable.vue -->
<script setup>
defineProps(['products'])
const emit = defineEmits(['add-to-cart', 'edit'])
</script>
```

### 9.2. Store-based Communication
```javascript
// Component A
cartStore.addToCart(product, cartId, buyerId, quantity)

// Component B (reactive)
const activeCart = computed(() => cartStore.activeCart)
```

### 9.3. Event Bus Alternative
- Using Pinia stores instead of traditional event bus
- Toast notifications via `toastStore`

---

## 10. Performance Considerations

### 10.1. Reactive Optimization
- Use `computed()` for derived state
- Use `watch()` with `{ deep: true }` sparingly

### 10.2. Component Lazy Loading
```javascript
// Future optimization
const DashboardView = () => import('./views/DashboardView.vue')
```

### 10.3. LocalStorage Limitations
- **Max size:** ~5-10MB per domain
- **Current usage:** Minimal (text-based data)
- **Future:** Consider IndexedDB for larger datasets

---

## 11. Error Handling & Validation

### 11.1. Cart Validation
```javascript
// Before checkout
if (!payerId.value) {
  toastStore.error('Please select a payer')
  return
}

if (cartStore.hasUnassignedItems(cartId)) {
  toastStore.error('All items must be assigned to a buyer')
  return
}
```

### 11.2. User Validation
```javascript
// Before adding to cart
if (!userStore.currentUser) {
  toastStore.error('Please log in first')
  return
}
```

### 11.3. Form Validation
- HTML5 `required` attributes
- Custom validation in submit handlers
- Toast feedback for errors

---

## 12. Future Enhancements

### 12.1. Planned Features
- [ ] Backend API integration (Firebase/Supabase)
- [ ] Real-time sync between users
- [ ] Split payment calculation algorithms
- [ ] Export reports (PDF/Excel)
- [ ] QR code for payment links
- [ ] Notification system

### 12.2. Technical Debt
- [ ] Add TypeScript for type safety
- [ ] Implement comprehensive unit tests (Vitest)
- [ ] Add E2E tests (Playwright)
- [ ] Optimize bundle size
- [ ] Add PWA support

---

*Document version: 1.0*  
*Last updated: 2025-12-03*
