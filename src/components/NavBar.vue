<template>
  <nav class="navbar">
    <!-- Guest Navbar -->
    <template v-if="!auth.isLoggedIn">
      <div class="left brand">Parking System</div>

      <div class="right">
        <RouterLink to="/login" class="nav-btn">Login</RouterLink>
      </div>
    </template>

    <template v-else-if="role === 'admin'">
      <div class="left">Welcome Admin</div>

      <div class="center">
        <RouterLink to="/dashboard/home">Home</RouterLink>
        <RouterLink to="/dashboard/user">Users</RouterLink>
        <RouterLink to="/dashboard/search">Search</RouterLink>
        <RouterLink to="/dashboard/summary">Summary</RouterLink>
        <button class="btn-link" @click="openLogoutModal">Logout</button>
      </div>

      <div class="right">
        <RouterLink to="/profile">Profile</RouterLink>
      </div>
    </template>

    <!-- User Navbar -->
    <template v-else>
      <div class="left">Welcome {{ auth.user?.username }}</div>

      <div class="center">
        <RouterLink to="/user/home">Home</RouterLink>
        <RouterLink to="/user/parking">Parking</RouterLink>
        <RouterLink to="/user/summary">Summary</RouterLink>
        <button class="btn-link" @click="openLogoutModal">Logout</button>
      </div>

      <div class="right">
        <RouterLink to="/profile">Profile</RouterLink>
      </div>
    </template>
  </nav>

  <Modal :is-open="showLogoutModal" @close="closeModal">
    <LogoutModal @close="closeModal" @confirm="confirmLogout" />
  </Modal>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import LogoutModal from '@/components/LogoutModal.vue'
import Modal from '@/components/modal.vue'

const auth = useAuthStore()
const router = useRouter()

const showLogoutModal = ref(false)
const role = computed(() => auth.user?.role || null)

function openLogoutModal() {
  showLogoutModal.value = true
}

function closeModal() {
  showLogoutModal.value = false
}

function confirmLogout() {
  auth.logout()
  closeModal()
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #f4f4f4;
  border-bottom: 1px solid #ddd;
}

.center {
  display: flex;
  gap: 20px;
  align-items: center;
}

.brand {
  font-size: 20px;
  font-weight: bold;
}

.nav-btn {
  padding: 8px 16px;
  background: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 6px;
}

.nav-btn:hover {
  background: #0056b3;
}

a {
  text-decoration: none;
  color: #333;
}

a.router-link-active {
  font-weight: bold;
}

.btn-link {
  background: none;
  border: none;
  color: #333;
  cursor: pointer;
  font-size: 16px;
}

.btn-link:hover {
  font-weight: bold;
}
</style>
