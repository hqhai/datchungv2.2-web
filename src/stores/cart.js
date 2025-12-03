import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {
    // Initialize from localStorage
    const savedCarts = localStorage.getItem('carts')
    const savedActiveCartId = localStorage.getItem('activeCartId')

    // Carts structure: { id, name, status: 'active' | 'paid', items: [], createdAt }
    const carts = ref(savedCarts ? JSON.parse(savedCarts) : [
        { id: 1, name: 'Default Cart', status: 'active', items: [], createdAt: new Date().toISOString() }
    ])

    const activeCartId = ref(savedActiveCartId ? Number(savedActiveCartId) : 1)

    // Ensure activeCartId is valid
    if (!carts.value.find(c => c.id === activeCartId.value)) {
        if (carts.value.length > 0) {
            activeCartId.value = carts.value[0].id
        } else {
            const defaultCart = { id: 1, name: 'Default Cart', status: 'active', items: [], createdAt: new Date().toISOString() }
            carts.value.push(defaultCart)
            activeCartId.value = defaultCart.id
        }
    }

    // Watch for changes and save to localStorage
    watch(carts, (newCarts) => {
        localStorage.setItem('carts', JSON.stringify(newCarts))
    }, { deep: true })

    watch(activeCartId, (newId) => {
        localStorage.setItem('activeCartId', newId)
    })

    const activeCart = computed(() => carts.value.find(c => c.id === activeCartId.value))

    const total = computed(() => {
        if (!activeCart.value) return 0
        return activeCart.value.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    })

    function createCart(name) {
        const newCart = {
            id: Date.now(),
            name: name || `Cart ${carts.value.length + 1}`,
            status: 'active',
            items: [],
            createdAt: new Date().toISOString()
        }
        carts.value.push(newCart)
        activeCartId.value = newCart.id
    }

    function switchCart(cartId) {
        activeCartId.value = cartId
    }

    function addToCart(product, cartId = null, buyerId = null, quantity = 1) {
        const targetCartId = cartId || activeCartId.value
        const targetCart = carts.value.find(c => c.id === targetCartId)

        if (!targetCart) return

        const existingItem = targetCart.items.find(item => item.product.id === product.id && item.buyerId === buyerId)
        if (existingItem) {
            existingItem.quantity += quantity
        } else {
            targetCart.items.push({
                id: Date.now(),
                product,
                quantity: quantity,
                buyerId
            })
        }
    }

    function updateBuyer(itemId, buyerId) {
        if (!activeCart.value) return
        const item = activeCart.value.items.find(i => i.id === itemId)
        if (item) {
            item.buyerId = buyerId
        }
    }

    function updateItemQuantity(itemId, quantity) {
        if (!activeCart.value) return
        const item = activeCart.value.items.find(i => i.id === itemId)
        if (item) {
            item.quantity = quantity
            if (item.quantity <= 0) {
                removeItem(itemId)
            }
        }
    }

    function removeItem(itemId) {
        if (!activeCart.value) return
        const index = activeCart.value.items.findIndex(i => i.id === itemId)
        if (index > -1) {
            activeCart.value.items.splice(index, 1)
        }
    }

    function markAsPaid(cartId) {
        const cart = carts.value.find(c => c.id === cartId)
        if (cart) {
            cart.status = 'paid'
        }
    }

    function updateCart(cartId, name) {
        const cart = carts.value.find(c => c.id === cartId)
        if (cart) {
            cart.name = name
        }
    }

    function hasUnassignedItems(cartId) {
        const cart = carts.value.find(c => c.id === cartId)
        if (!cart) return false
        return cart.items.some(item => item.buyerId === null)
    }

    return {
        carts,
        activeCartId,
        activeCart,
        total,
        createCart,
        switchCart,
        addToCart,
        updateBuyer,
        updateItemQuantity,
        removeItem,
        markAsPaid,
        updateCart,
        hasUnassignedItems
    }
})
