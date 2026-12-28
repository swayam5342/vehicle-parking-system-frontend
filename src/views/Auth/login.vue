<template>
  <div class="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
    <div class="card shadow-sm w-100" style="max-width: 400px">
      <div class="card-body">
        <h3 class="text-center mb-4">Login</h3>

        <form @submit.prevent="loginUser">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="form-control"
              placeholder="Enter email"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input
              v-model="form.password"
              type="password"
              class="form-control"
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" class="btn btn-dark w-100" :disabled="loading">
            {{ loading ? 'Logging in…' : 'Login' }}
          </button>
        </form>

        <p class="text-center mt-3 mb-0">
          Don’t have an account?
          <RouterLink to="/register" class="text-decoration-none fw-semibold">Register</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const form = ref({ email: '', password: '' })
const loading = ref(false)

async function loginUser() {
  loading.value = true
  try {
    await auth.login(form.value)
    router.push('/dashboard')
  } catch (err) {
    alert(err.response?.data?.message || 'Login failed')
  } finally {
    loading.value = false
  }
}
</script>
<style scoped></style>
