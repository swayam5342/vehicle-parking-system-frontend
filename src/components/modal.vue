<template>
  <div v-if="isOpen" class="overlay" @click.self="$emit('close')">
    <div class="modal-box">
      <button class="close-x" @click="close">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M18 6L6 18M6 6L18 18"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <div class="modal-content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['close'])
defineProps({
  isOpen: { type: Boolean, required: true },
})

function close() {
  emit('close')
}
</script>

<style scoped>
/* Background */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

/* Modal */
.modal-box {
  position: relative;
  background: white;
  padding: 25px;
  width: 400px;
  max-width: 90%;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.25);
}

/* X close button */
.close-x {
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 26px;
  font-weight: bold;
  cursor: pointer;
  color: #333;
  line-height: 1;
}

.close-x:hover {
  color: #ff0000;
}

/* Slot content */
.modal-content {
  margin-top: 20px;
}
</style>
