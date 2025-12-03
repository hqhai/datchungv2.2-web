<script setup>
import BaseCard from './ui/BaseCard.vue'
import BaseButton from './ui/BaseButton.vue'

defineProps({
  friend: Object
})
</script>

<template>
  <BaseCard class="friend-card">
    <img :src="friend.avatar" :alt="friend.name" class="avatar">
    <div class="info">
      <h3>{{ friend.name }}</h3>
      <p>Friend</p>
    </div>
    <BaseButton variant="secondary" class="action-btn">Message</BaseButton>
  </BaseCard>
</template>

<style scoped>
.friend-card {
  align-items: center;
  text-align: center;
  padding: 1.5rem;
  height: 100%;
  justify-content: space-between;
}
.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
  border: 3px solid white;
  box-shadow: var(--shadow-md);
}
.info h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-color);
}
.info p {
  margin: 0.25rem 0 1rem;
  color: var(--text-muted);
  font-size: 0.9rem;
}
.action-btn {
  width: 100%;
  font-size: 0.85rem;
  padding: 0.5rem;
}
</style>
