<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="modal-box">
      <button class="close-x" @click="$emit('close')">×</button>

      <h3 class="title">Confirm Delete</h3>

      <p class="message">
        Are you sure you want to delete <b>{{ itemName }}</b
        >?<br />
        This action cannot be undone.
      </p>

      <div class="buttons">
        <button class="cancel-btn" @click="$emit('close')">Cancel</button>
        <button class="delete-btn" @click="$emit('confirm')">Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  itemName: {
    type: String,
    default: 'this item',
  },
})
defineEmits(['close', 'confirm'])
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
  width: 350px;
  padding: 25px;
  border-radius: 12px;
  position: relative;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.25);
}

.close-x {
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 26px;
  cursor: pointer;
}

.title {
  text-align: center;
  margin-bottom: 12px;
}

.message {
  text-align: center;
  margin-bottom: 20px;
  font-size: 15px;
}

.buttons {
  display: flex;
  justify-content: space-between;
}

.cancel-btn {
  background: #ccc;
  padding: 8px 20px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.delete-btn {
  background: #dc3545;
  color: white;
  padding: 8px 20px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}
</style>
