<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseInput from '../components/ui/BaseInput.vue'
import BaseCard from '../components/ui/BaseCard.vue'

const username = ref('')
const router = useRouter()
const userStore = useUserStore()

const handleLogin = () => {
  if (username.value.trim()) {
    userStore.login(username.value)
    router.push('/')
  }
}
</script>

<template>
  <div class="login-container">
    <BaseCard class="login-card">
      <h1 class="title text-gradient">Welcome Back</h1>
      <p class="subtitle">Join the group buying experience</p>
      
      <form @submit.prevent="handleLogin">
        <BaseInput 
          v-model="username" 
          label="Username" 
          placeholder="Enter your name" 
          required 
        />
        <BaseButton block type="submit">Start Shopping</BaseButton>
      </form>
    </BaseCard>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
}
.login-card {
  width: 100%;
  max-width: 400px;
  text-align: center;
  padding: 2.5rem;
}
.title {
  margin-bottom: 0.5rem;
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.025em;
}
.subtitle {
  color: var(--text-muted);
  margin-bottom: 2rem;
  font-size: 1.1rem;
}
</style>
