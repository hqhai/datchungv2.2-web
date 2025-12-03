<script setup>
import { computed } from 'vue'
import { useDebtStore } from '../stores/debt'
import { useUserStore } from '../stores/user'
import BaseCard from './ui/BaseCard.vue'

const debtStore = useDebtStore()
const userStore = useUserStore()

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

const userBalances = computed(() => {
  if (!userStore.currentUser) return []
  
  const users = [userStore.currentUser, ...userStore.friends]
  return users.map(user => ({
    ...user,
    balance: debtStore.getBalance(user.id)
  }))
})
</script>

<template>
  <BaseCard class="dashboard">
    <h2>Debt Dashboard</h2>
    
    <div class="balances-grid">
      <div v-for="user in userBalances" :key="user.id" class="balance-card" :class="{ positive: user.balance > 0, negative: user.balance < 0 }">
        <img :src="user.avatar" :alt="user.name" class="avatar">
        <div class="info">
          <h3>{{ user.name }}</h3>
          <p class="balance">{{ user.balance > 0 ? '+' : '' }}{{ formatPrice(user.balance) }}</p>
          <p class="status">{{ user.balance > 0 ? 'To receive' : (user.balance < 0 ? 'To pay' : 'Settled') }}</p>
        </div>
      </div>
    </div>

    <div class="transactions-list" v-if="debtStore.debts.length > 0">
      <h3>Recent Transactions</h3>
      <ul class="tx-list">
        <li v-for="debt in debtStore.debts.slice().reverse()" :key="debt.id" class="tx-item">
          <span class="tx-desc">{{ debt.description }}</span>
          <span class="tx-amount">{{ formatPrice(debt.amount) }}</span>
        </li>
      </ul>
    </div>
  </BaseCard>
</template>

<style scoped>
.dashboard {
  padding: 1.5rem;
  margin-top: 3rem;
}
.balances-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}
.balance-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255,255,255,0.5);
  border-radius: 0.75rem;
  border: 1px solid transparent;
  transition: transform 0.2s;
}
.balance-card:hover {
  transform: translateY(-2px);
}
.balance-card.positive {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.1);
}
.balance-card.negative {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}
.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}
.info h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}
.balance {
  font-weight: 700;
  font-size: 1.1rem;
  margin: 0.25rem 0;
}
.positive .balance { color: #059669; }
.negative .balance { color: #dc2626; }
.status {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin: 0;
}
.tx-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.tx-item {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(0,0,0,0.05);
}
.tx-desc {
  color: var(--text-color);
}
.tx-amount {
  font-weight: 600;
}
</style>
