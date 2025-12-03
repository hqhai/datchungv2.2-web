import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductStore = defineStore('product', () => {
    const products = ref([
        { id: 1, name: 'Pizza Pepperoni', price: 150000, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=150&q=80' },
        { id: 2, name: 'Coca Cola', price: 15000, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=150&q=80' },
        { id: 3, name: 'Fried Chicken', price: 35000, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=150&q=80' },
        { id: 4, name: 'French Fries', price: 25000, image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=150&q=80' },
    ])

    function addProduct(product) {
        products.value.push({
            id: Date.now(),
            ...product
        })
    }

    function updateProduct(updatedProduct) {
        const index = products.value.findIndex(p => p.id === updatedProduct.id)
        if (index !== -1) {
            products.value[index] = { ...products.value[index], ...updatedProduct }
        }
    }

    return { products, addProduct, updateProduct }
})
