<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="modal-box">
      <button class="close-x" @click="$emit('close')">×</button>

      <h3>{{ title }}</h3>

      <form @submit.prevent="saveLot">
        <div class="form-group">
          <label>Lot Name</label>
          <input v-model="form.name" class="form-control" required />
        </div>

        <div class="form-group">
          <label>Address</label>
          <input v-model="form.address" class="form-control" required />
        </div>

        <div class="form-group">
          <label>Pincode</label>
          <input v-model="form.pincode" class="form-control" required />
        </div>

        <div class="form-group">
          <label>Price (₹ per hour)</label>
          <input type="number" v-model="form.price" class="form-control" required />
        </div>

        <div class="form-group">
          <label>Number of Spots</label>
          <input type="number" v-model="form.number_of_spots" class="form-control" required />
        </div>

        <button class="save-btn" type="submit">Save Changes</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'

const props = defineProps({
  initialData: { type: Object, required: true },
})

const emit = defineEmits(['save', 'close'])

const form = reactive({
  name: props.initialData.name || '',
  address: props.initialData.address || '',
  pincode: props.initialData.pincode || '',
  price: props.initialData.price || '',
  number_of_spots: props.initialData.number_of_spots || '',
})

const title = computed(() => (props.initialData.id ? 'Edit Parking Lot' : 'Add Parking Lot'))

function saveLot() {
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
