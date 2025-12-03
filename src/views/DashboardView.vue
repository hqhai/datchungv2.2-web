<script setup>
import { computed, ref } from 'vue'
import { useDebtStore } from '../stores/debt'
import { useUserStore } from '../stores/user'
import { useI18n } from 'vue-i18n'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'vue-chartjs'
import BaseCard from '../components/ui/BaseCard.vue'

ChartJS.register(ArcElement, Tooltip, Legend)

const debtStore = useDebtStore()
const userStore = useUserStore()
const { t } = useI18n()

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

// Chart Data
const chartData = computed(() => {
  const labels = []
  const data = []
  const backgroundColor = []

  userBalances.value.forEach(user => {
    if (user.balance !== 0) {
      labels.push(user.name)
      data.push(user.balance)
      // Green for positive (to receive), Red for negative (to pay)
      backgroundColor.push(user.balance > 0 ? '#10b981' : '#ef4444')
    }
  })

  return {
    labels,
    datasets: [{
      data,
      backgroundColor
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false
}
</script>

<template>
  <div class="dashboard-view">
    <div class="page-header">
      <h1>{{ t('dashboard.title') }}</h1>
    </div>

    <div class="dashboard-grid">
      <!-- Chart Section -->
      <BaseCard class="chart-card">
        <h3>{{ t('dashboard.balance_overview') }}</h3>
        <div class="chart-container">
          <Pie :data="chartData" :options="chartOptions" v-if="chartData.datasets[0].data.length > 0" />
          <p v-else class="no-data">{{ t('dashboard.no_data') }}</p>
        </div>
      </BaseCard>

      <!-- Debt Table Section -->
      <BaseCard class="table-card">
        <h3>{{ t('dashboard.debt_details') }}</h3>
        <table class="debt-table">
          <thead>
            <tr>
              <th>{{ t('dashboard.user') }}</th>
              <th>{{ t('dashboard.balance') }}</th>
              <th>{{ t('dashboard.status') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in userBalances" :key="user.id">
              <td>
                <div class="user-cell">
                  <img :src="user.avatar" class="avatar-sm">
                  <span>{{ user.name }}</span>
                </div>
              </td>
              <td :class="{ positive: user.balance > 0, negative: user.balance < 0 }">
                {{ formatPrice(user.balance) }}
              </td>
              <td>
                <span class="status-badge" :class="{ positive: user.balance > 0, negative: user.balance < 0 }">
                  {{ user.balance > 0 ? t('dashboard.receives') : (user.balance < 0 ? t('dashboard.pays') : t('dashboard.settled')) }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </BaseCard>
    </div>

    <!-- Transaction History -->
    <BaseCard class="history-card">
      <h3>{{ t('dashboard.transaction_history') }}</h3>
      <table class="history-table">
        <thead>
          <tr>
            <th>{{ t('dashboard.date') }}</th>
            <th>{{ t('dashboard.description') }}</th>
            <th>{{ t('dashboard.amount') }}</th>
            <th>{{ t('dashboard.debtor') }}</th>
            <th>{{ t('dashboard.creditor') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="debt in debtStore.debts.slice().reverse()" :key="debt.id">
            <td>{{ new Date(debt.date).toLocaleDateString() }}</td>
            <td>{{ debt.description }}</td>
            <td class="amount">{{ formatPrice(debt.amount) }}</td>
            <td>{{ userBalances.find(u => u.id === debt.debtorId)?.name || 'Unknown' }}</td>
            <td>{{ userBalances.find(u => u.id === debt.creditorId)?.name || 'Unknown' }}</td>
          </tr>
        </tbody>
      </table>
    </BaseCard>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 2rem;
}
.page-header h1 {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.chart-card, .table-card, .history-card {
  padding: 1.5rem;
}

.chart-container {
  height: 300px;
  position: relative;
}

.no-data {
  text-align: center;
  color: var(--text-muted);
  margin-top: 2rem;
}

.debt-table, .history-table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid rgba(0,0,0,0.05);
}

th {
  font-weight: 600;
  color: var(--text-muted);
  font-size: 0.85rem;
  text-transform: uppercase;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar-sm {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.positive { color: #10b981; }
.negative { color: #ef4444; }

.status-badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  background: rgba(0,0,0,0.05);
  color: var(--text-muted);
}

.status-badge.positive {
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
}

.status-badge.negative {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
}

.amount {
  font-weight: 600;
}
</style>
