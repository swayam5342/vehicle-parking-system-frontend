<template>
  <div v-if="message" :class="['notify', type]">
    {{ message }}
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useNotificationStore } from '@/stores/notification'

const { message, type } = storeToRefs(useNotificationStore())
</script>

<style scoped>
.notify {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #444;
  color: white;
  padding: 12px 20px;
  border-radius: 6px;
  z-index: 9999;
  font-size: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
  animation: fade 0.3s ease;
}

.success {
  background: #28a745;
}

.error {
  background: #dc3545;
}

@keyframes fade {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
  }
}
</style>
