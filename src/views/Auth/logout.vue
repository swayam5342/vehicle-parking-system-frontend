<template>
  <div class="overlay">
    <div class="modal-box">
      <button class="close-x" @click="cancelLogout">×</button>

      <h3>Confirm Logout</h3>
      <p>Are you sure you want to logout?</p>

      <div class="buttons">
        <button class="cancel" @click="cancelLogout">Cancel</button>
        <button class="logout" @click="confirmLogout">Logout</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

function confirmLogout() {
  auth.logout()
  router.push('/login')
}

function cancelLogout() {
  router.back()
}
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.modal-box {
  background: white;
  padding: 25px;
  width: 350px;
  border-radius: 12px;
  position: relative;
  text-align: center;
}

.close-x {
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 26px;
  cursor: pointer;
}

.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.cancel {
  background: #ccc;
  padding: 10px;
  border-radius: 6px;
  border: none;
  flex: 1;
  margin-right: 10px;
  cursor: pointer;
}

.logout {
  background: #dc3545;
  color: white;
  padding: 10px;
  border-radius: 6px;
  border: none;
  flex: 1;
  cursor: pointer;
}
</style>
