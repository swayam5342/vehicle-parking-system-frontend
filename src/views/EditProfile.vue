<template>
  <div class="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
    <h3 class="text-2xl font-semibold text-gray-800 mb-6">Edit Profile</h3>

    <form @submit.prevent="updateProfile" class="space-y-5">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Username</label>
        <input
          v-model="form.username"
          type="text"
          required
          class="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-2.5"
          placeholder="Enter username"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          v-model="form.email"
          type="email"
          required
          class="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-2.5"
          placeholder="Enter email"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
        <input
          v-model="form.pincode"
          type="text"
          class="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-2.5"
          placeholder="Enter pincode"
        />
      </div>

      <div class="flex justify-end gap-3 pt-2">
        <button
          type="button"
          @click="$emit('cancel')"
          class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          type="submit"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:bg-blue-300 transition"
        >
          Save
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import api from '@/services/api'
import { useAuthStore } from '../stores/auth'

const props = defineProps({
  user: Object,
})
const emit = defineEmits(['updated', 'cancel'])

const auth = useAuthStore()

const form = ref({
  username: '',
  email: '',
  pincode: '',
})

watch(
  () => props.user,
  (u) => {
    if (u) {
      form.value.username = u.username
      form.value.email = u.email
      form.value.pincode = u.pincode
    }
  },
  { immediate: true },
)

async function updateProfile() {
  try {
    await api.put('/profile', form.value)
    await auth.fetchUser()
    emit('updated')
  } catch (err) {
    console.error('Profile update failed', err)
  }
}
</script>
