<template>
  <div class="container mt-4">
    <h2 class="mb-3">All Users</h2>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Loading users...</p>
    </div>

    <table v-else class="user-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Username</th>
          <th>Email</th>
          <th>Role</th>
          <th>Pincode</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="user in filteredUsers" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.email }}</td>
          <td>
            <span :class="'role ' + user.role">{{ user.role }}</span>
          </td>
          <td>{{ user.pincode }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import api from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const users = ref([])
const loading = ref(true)

// Filter out admins
const filteredUsers = computed(() => users.value.filter((u) => u.role !== 'admin'))

async function fetchUsers() {
  try {
    const { data } = await api.get('/admin/users', {
      headers: {
        Authorization: `Bearer ${auth.token}`,
      },
    })
    users.value = data
  } catch (err) {
    console.error('Failed to fetch users', err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchUsers)
</script>

<style scoped>
.container {
  padding: 20px;
}

.loading {
  text-align: center;
  margin-top: 40px;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 4px solid #ddd;
  border-top-color: #007bff;
  border-radius: 50%;
  margin: 0 auto 10px;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
}

.user-table th,
.user-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  text-align: left;
}

.user-table th {
  background: #f5f5f5;
  font-weight: bold;
}

.role {
  padding: 4px 8px;
  border-radius: 6px;
  color: white;
  text-transform: capitalize;
  font-size: 14px;
}

.role.user {
  background: #28a745;
}

.user-table tr:hover {
  background: #f9f9f9;
}
</style>
