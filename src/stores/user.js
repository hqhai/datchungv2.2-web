import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
    // Initialize from localStorage
    const savedUser = localStorage.getItem('currentUser')
    const currentUser = ref(savedUser ? JSON.parse(savedUser) : null)

    const friends = ref([
        { id: 1, name: 'Alice Nguyen', avatar: 'https://i.pravatar.cc/150?u=1' },
        { id: 2, name: 'Bob Tran', avatar: 'https://i.pravatar.cc/150?u=2' },
        { id: 3, name: 'Charlie Le', avatar: 'https://i.pravatar.cc/150?u=3' },
    ])

    function login(username) {
        const user = {
            id: Date.now(),
            name: username,
            avatar: `https://i.pravatar.cc/150?u=${username}`
        }
        currentUser.value = user
        localStorage.setItem('currentUser', JSON.stringify(user))
    }

    function logout() {
        currentUser.value = null
        localStorage.removeItem('currentUser')
    }

    function addFriend(name) {
        friends.value.push({
            id: Date.now(),
            name: name,
            avatar: `https://i.pravatar.cc/150?u=${name}`
        })
    }

    function removeFriend(id) {
        friends.value = friends.value.filter(f => f.id !== id)
    }

    return { currentUser, friends, login, logout, addFriend, removeFriend }
})
