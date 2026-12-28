<template>
  <div class="lot-card">
    <div class="card-header">
      <h4>{{ lot.name }}</h4>

      <div class="actions">
        <button class="btn warn" @click="$emit('edit', lot)">Edit</button>
        <button class="btn danger" @click="showDeleteModal = true">Delete</button>
      </div>
    </div>

    <div class="card-body">
      <p><b>Location:</b> {{ lot.address }}</p>
      <p><b>Pincode:</b> {{ lot.pincode }}</p>
      <p><b>Price:</b> ₹{{ lot.price }}/hr</p>

      <p>
        <b>Occupied:</b>
        {{ occupied }}/{{ lot.number_of_spots }}
      </p>

      <div class="spots">
        <button
          v-for="spot in lot.spots"
          :key="spot.id"
          class="spot-btn"
          :class="spot.status === 'A' ? 'spot-free' : 'spot-occ'"
          @click="$emit('spot-click', spot)"
        >
          {{ spot.status }}
        </button>
      </div>
    </div>

    <DeleteLot
      v-if="showDeleteModal"
      :itemName="lot.name"
      @confirm="confirmDelete"
      @close="showDeleteModal = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import DeleteLot from './DeleteLot.vue'

const props = defineProps({
  lot: Object,
})

const emit = defineEmits(['delete', 'edit', 'spot-click'])

const showDeleteModal = ref(false)

function confirmDelete() {
  showDeleteModal.value = false
  emit('delete', props.lot.id)
}

const occupied = computed(() => props.lot.spots.filter((s) => s.status === 'O').length)
</script>

<style scoped>
.lot-card {
  border: 1px solid #ddd;
  border-radius: 10px;
  background: white;
  padding: 16px;
}

.card-header {
  display: flex;
  justify-content: space-between;
}

.actions {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 6px 10px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.warn {
  background: #ffc107;
}

.danger {
  background: #dc3545;
  color: white;
}

.spots {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.spot-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  font-size: 16px;
  cursor: pointer;
}

.spot-free {
  background: #28a745;
  color: white;
}

.spot-occ {
  background: #dc3545;
  color: white;
}
</style>
