<template>
  <nav class="navbar">
    <!-- Left -->
    <div class="left">Welcome, {{ username }}</div>

    <!-- Center -->
    <div class="center">
      <RouterLink to="/home">Home</RouterLink>
      <RouterLink to="/parking">Parking</RouterLink>
      <RouterLink to="/summary">Summary</RouterLink>
      <RouterLink to="/logout">Logout</RouterLink>
    </div>

    <!-- Right -->
    <div class="right">
      <RouterLink to="/profile">Profile</RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { RouterLink } from 'vue-router'

const auth = useAuthStore()

const username = computed(() => auth.user?.username || 'User')
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #f4f4f4;
  border-bottom: 1px solid #ddd;
  font-size: 16px;
}

.center {
  display: flex;
  gap: 20px;
}

.left,
.right {
  font-weight: 500;
}

a {
  text-decoration: none;
  color: #333;
}

a.router-link-active {
  font-weight: bold;
}
</style>
