<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/user'
import { useToastStore } from '../stores/toast'
import { useI18n } from 'vue-i18n'
import FriendCard from '../components/FriendCard.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseModal from '../components/ui/BaseModal.vue'
import BaseInput from '../components/ui/BaseInput.vue'

const userStore = useUserStore()
const toastStore = useToastStore()
const { t } = useI18n()
const showAddFriendModal = ref(false)
const newFriendName = ref('')

const handleAddFriend = () => {
  if (newFriendName.value.trim()) {
    userStore.addFriend(newFriendName.value)
    toastStore.success(`Added friend: ${newFriendName.value}`)
    newFriendName.value = ''
    showAddFriendModal.value = false
  }
}

const handleRemoveFriend = (friend) => {
  if (confirm(`Remove ${friend.name} from friends?`)) {
    // Assuming userStore has a removeFriend method, if not we might need to add it or just simulate
    // userStore.removeFriend(friend.id) 
    // Since removeFriend might not exist in store yet based on previous context, let's check or add it.
    // For now, I'll assume it exists or I'll add it to store in next step if needed.
    // Actually, looking at previous file reads, userStore only had addFriend.
    // I will add removeFriend to userStore next.
    userStore.removeFriend(friend.id)
    toastStore.success(`Removed friend: ${friend.name}`)
  }
}
</script>

<template>
  <div class="friends-view">
    <div class="page-header">
      <h1>{{ t('friends.title') }}</h1>
      <BaseButton @click="showAddFriendModal = true">{{ t('friends.add_friend') }}</BaseButton>
    </div>

    <div class="friends-list-vertical">
      <div v-for="friend in userStore.friends" :key="friend.id" class="friend-row glass-panel">
        <img :src="friend.avatar" :alt="friend.name" class="avatar">
        <div class="info">
          <h3>{{ friend.name }}</h3>
          <p>{{ t('menu.friends') }}</p>
        </div>
        <div class="actions">
          <BaseButton variant="secondary" class="sm-btn" @click="toastStore.info('Chat feature coming soon!')">
            <i class="bi bi-chat-dots"></i>
          </BaseButton>
          <BaseButton variant="danger" class="sm-btn" @click="handleRemoveFriend(friend)">
            <i class="bi bi-person-dash"></i>
          </BaseButton>
        </div>
      </div>
    </div>

    <!-- Add Friend Modal -->
    <BaseModal 
      :show="showAddFriendModal" 
      :title="t('friends.add_friend')" 
      @close="showAddFriendModal = false"
    >
      <form @submit.prevent="handleAddFriend">
        <BaseInput 
          v-model="newFriendName" 
          :label="t('friends.friend_name')" 
          :placeholder="t('friends.enter_name')" 
          required 
        />
        <div class="modal-actions">
          <BaseButton type="button" variant="secondary" @click="showAddFriendModal = false">{{ t('common.cancel') }}</BaseButton>
          <BaseButton type="submit">{{ t('common.add') }}</BaseButton>
        </div>
      </form>
    </BaseModal>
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

.friends-list-vertical {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 800px;
}

.friend-row {
  display: flex;
  align-items: center;
  padding: 1rem;
  gap: 1.5rem;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}

.info {
  flex: 1;
}

.info h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.info p {
  margin: 0.25rem 0 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.sm-btn {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}
</style>
