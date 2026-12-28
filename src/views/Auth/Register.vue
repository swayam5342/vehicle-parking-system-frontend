<template>
  <div class="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
    <div class="card shadow-sm w-100" style="max-width: 400px">
      <div class="card-body">
        <h3 class="text-center mb-4">Register</h3>

        <form @submit.prevent="registerUser">
          <!-- username -->
          <div class="mb-3">
            <label class="form-label">username</label>
            <input
              v-model="form.username"
              class="form-control"
              placeholder="Enter username"
              required
            />
          </div>

          <!-- Email -->
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input
              type="email"
              v-model="form.email"
              class="form-control"
              placeholder="Enter email"
              required
            />
          </div>

          <!-- Password -->
          <div class="mb-3">
            <label class="form-label">Password</label>
            <input
              type="password"
              v-model="form.password"
              class="form-control"
              placeholder="Enter password"
              required
            />
          </div>

          <!-- Pincode -->
          <div class="mb-3">
            <label class="form-label">Pincode</label>
            <input
              type="text"
              v-model="form.pincode"
              class="form-control"
              placeholder="Enter 6-digit pincode"
              minlength="6"
              maxlength="6"
              required
            />
          </div>

          <!-- Submit -->
          <button type="submit" class="btn btn-dark w-100" :disabled="loading">
            {{ loading ? 'Registering…' : 'Register' }}
          </button>
        </form>

        <p class="text-center mt-3 mb-0">
          Already have an account?
          <RouterLink to="/login" class="text-decoration-none fw-semibold">Login</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import api from '../../services/api'

const router = useRouter()
const loading = ref(false)
const form = ref({
  name: '',
  email: '',
  password: '',
  pincode: '',
})

async function registerUser() {
  loading.value = true
  try {
    await api.post('/register', form.value)
    router.push('/login')
  } catch (err) {
    alert(err.response?.data?.message || 'Registration failed')
  } finally {
    loading.value = false
  }
}
</script>
