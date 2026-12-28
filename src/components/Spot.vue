<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="modal-box">
      <button class="close-x" @click="$emit('close')">×</button>

      <h3>Spot ID: {{ spot.id }}</h3>

      <span class="badge" :class="spot.status === 'A' ? 'free' : 'occ'">
        {{ spot.status === 'A' ? 'Available' : 'Occupied' }}
      </span>

      <div class="spot-details">
        <template v-if="spot.status === 'O'">
          <p><b>Customer:</b> {{ spot.customer }}</p>
          <p><b>Vehicle No:</b> {{ spot.vehicle_number }}</p>
          <p><b>Park Time:</b> {{ format(spot.park_time) }}</p>
          <p><b>Current Cost:</b> ₹{{ spot.cost }}</p>
        </template>

        <template v-else>
          <p>This spot is <b>available</b>.</p>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  spot: Object,
})

function format(date) {
  return new Date(date).toLocaleString()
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
  padding: 25px;
  width: 380px;
  border-radius: 12px;
  position: relative;
}

.close-x {
  position: absolute;
  right: 10px;
  top: 10px;
  font-size: 26px;
  background: none;
  border: none;
  cursor: pointer;
}

.badge {
  padding: 6px 12px;
  border-radius: 8px;
  color: white;
}

.free {
  background: #28a745;
}

.occ {
  background: #dc3545;
}

.spot-details {
  margin-top: 15px;
}
</style>
