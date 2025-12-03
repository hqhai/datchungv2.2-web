import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useDebtStore = defineStore('debt', () => {
    // Initialize from localStorage
    const savedDebts = localStorage.getItem('debts')
    const debts = ref(savedDebts ? JSON.parse(savedDebts) : [])

    // Watch for changes and save
    watch(debts, (newDebts) => {
        localStorage.setItem('debts', JSON.stringify(newDebts))
    }, { deep: true })

    function addDebt(debtorId, creditorId, amount, description) {
        debts.value.push({
            id: Date.now() + Math.random(),
            debtorId,
            creditorId,
            amount,
            date: new Date().toISOString(),
            description
        })
    }

    // Calculate net balance for a user
    const getBalance = (userId) => {
        let balance = 0
        debts.value.forEach(debt => {
            if (debt.creditorId === userId) {
                balance += debt.amount // They are owed money (positive)
            } else if (debt.debtorId === userId) {
                balance -= debt.amount // They owe money (negative)
            }
        })
        return balance
    }

    return { debts, addDebt, getBalance }
})
