<template>
  <div class="profile-container">
    <h2>My Profile</h2>

    <div class="profile-card">
      <p><strong>Username:</strong> {{ user?.username }}</p>
      <p><strong>Email:</strong> {{ user?.email }}</p>
      <p><strong>Pincode:</strong> {{ user?.pincode }}</p>
      <p><strong>Role:</strong> {{ user?.role }}</p>

      <button class="edit-btn" @click="openEditModal">Edit Profile</button>
    </div>

    <!-- Edit Profile Modal -->
    <EditProfileModal
      v-if="showEditModal"
      :initial-data="user"
      @close="showEditModal = false"
      @save="updateProfile"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import EditProfileModal from '@/components/EditProfile.vue'
import api from '@/services/api'

const auth = useAuthStore()

const user = computed(() => auth.user)
const showEditModal = ref(false)

function openEditModal() {
  showEditModal.value = true
}

async function updateProfile(updatedData) {
  try {
    const { data } = await api.put('/profile', updatedData, {
      headers: {
        Authorization: `Bearer ${auth.token}`,
      },
    })

    auth.user = data.user
    localStorage.setItem('user', JSON.stringify(data.user))

    showEditModal.value = false
  } catch (err) {
    alert(err.response?.data?.error || 'Failed to update profile')
  }
}
</script>

<style scoped>
.profile-container {
  max-width: 600px;
  margin: 40px auto;
}

.profile-card {
  padding: 20px;
  background: #fafafa;
  border-radius: 12px;
  border: 1px solid #ddd;
}

.edit-btn {
  margin-top: 10px;
  padding: 10px 15px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.edit-btn:hover {
  background: #0056b3;
}
</style>
