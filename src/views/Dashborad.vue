<template>
  <div>
    <Admin v-if="role === 'admin'" />
    <User v-else />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import Admin from './Dashboard/Admin.vue'
import User from './Dashboard/User.vue'

const authStore = useAuthStore()

onMounted(() => {
  authStore.fetchUser()
})

const role = computed(() => authStore.role)

console.log('Role in dashboard:', role.value)
</script>

<style scoped></style>
