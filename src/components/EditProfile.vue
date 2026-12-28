<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="modal-box">
      <button class="close-x" @click="$emit('close')">×</button>

      <h3>Edit Profile</h3>

      <form @submit.prevent="saveProfile">
        <div class="form-group">
          <label>Username</label>
          <input type="text" v-model="form.username" class="form-control" />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="form.email" class="form-control" />
        </div>

        <div class="form-group">
          <label>New Password (optional)</label>
          <input type="password" v-model="form.password" class="form-control" />
        </div>

        <div class="form-group">
          <label>Pincode</label>
          <input type="text" v-model="form.pincode" class="form-control" />
        </div>

        <button class="save-btn" type="submit">Save Changes</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const props = defineProps({
  initialData: Object,
})
const emit = defineEmits(['close', 'save'])

const form = reactive({
  username: props.initialData?.username || '',
  email: props.initialData?.email || '',
  password: '',
  pincode: props.initialData?.pincode || '',
})

function saveProfile() {
  emit('save', { ...form })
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
}
.modal-box {
  background: white;
  width: 400px;
  padding: 25px;
  border-radius: 12px;
  position: relative;
}
.close-x {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 28px;
  background: none;
  border: none;
  cursor: pointer;
}
.form-group {
  margin-bottom: 15px;
}
.form-control {
  width: 100%;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
}
.save-btn {
  width: 100%;
  padding: 10px;
  background: #28a745;
  border: none;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}
.save-btn:hover {
  background: #1e7e34;
}
</style>
