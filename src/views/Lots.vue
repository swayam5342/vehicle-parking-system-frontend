<template>
  <div class="container mt-4">
    <div class="header mb-4">
      <div>
        <h2>Parking Lots Overview</h2>
        <p class="text-muted">Manage your parking locations and settings</p>
      </div>
      <button class="add-btn" @click="openAddModal">+ Add Parking Lot</button>
    </div>
    <div class="search-bar card p-3 shadow-sm mb-4">
      <div class="row g-2 align-items-center">
        <div class="col-md-3">
          <input
            type="text"
            v-model="filters.name"
            class="form-control"
            placeholder="Search by Name"
          />
        </div>

        <div class="col-md-4">
          <input
            type="text"
            v-model="filters.address"
            class="form-control"
            placeholder="Search by Address"
          />
        </div>

        <div class="col-md-3">
          <input
            type="text"
            v-model="filters.pincode"
            class="form-control"
            placeholder="Search by PIN code"
          />
        </div>

        <div class="col-md-2">
          <button class="btn btn-primary w-100" @click="fetchLots">🔍 Filter</button>
        </div>
      </div>
    </div>

    <!-- Lots Grid -->
    <div class="lots-grid">
      <Lot
        v-for="lot in lots"
        :key="lot.id"
        :lot="lot"
        @edit="openEditModal"
        @delete="deleteLot"
        @spot-click="openSpotModal"
      />
    </div>

    <!-- No Results Message -->
    <div v-if="lots.length === 0" class="text-center text-muted py-5">
      <p>No parking lots found matching your filters.</p>
    </div>

    <!-- Edit Lot Modal -->
    <Modal :is-open="showEditModal" @close="showEditModal = false">
      <EditLot :initialData="lotToEdit" @save="updateLot" @close="showEditModal = false" />
    </Modal>

    <Modal :is-open="showAddModal" @close="showAddModal = false">
      <EditLot :initialData="emptyLot" @save="createLot" @close="showAddModal = false" />
    </Modal>

    <Spot v-if="showSpotModal" :spot="selectedSpot" @close="showSpotModal = false" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Lot from '@/components/Lot.vue'
import Modal from '@/components/modal.vue'
import EditLot from '@/components/EditLot.vue'
import Spot from '@/components/Spot.vue'
import api from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'

const auth = useAuthStore()
const notify = useNotificationStore()

const lots = ref([])

const showEditModal = ref(false)
const showAddModal = ref(false)
const showSpotModal = ref(false)

const lotToEdit = ref(null)
const selectedSpot = ref(null)

// Filter state
const filters = ref({
  name: '',
  address: '',
  pincode: '',
})

const emptyLot = {
  name: '',
  address: '',
  pincode: '',
  price: '',
  number_of_spots: '',
}

async function fetchLots() {
  try {
    // Build query params from filters
    const params = new URLSearchParams()
    if (filters.value.name) params.append('name', filters.value.name)
    if (filters.value.address) params.append('address', filters.value.address)
    if (filters.value.pincode) params.append('pincode', filters.value.pincode)

    const queryString = params.toString()
    const url = queryString ? `/lots?${queryString}` : '/lots'

    const { data } = await api.get(url, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })
    lots.value = data
  } catch (err) {
    notify.show('Failed to load lots', 'error')
  }
}

function openEditModal(lot) {
  lotToEdit.value = { ...lot }
  showEditModal.value = true
}

function openAddModal() {
  lotToEdit.value = { ...emptyLot }
  showAddModal.value = true
}

function openSpotModal(spot) {
  selectedSpot.value = spot
  showSpotModal.value = true
}

async function deleteLot(id) {
  try {
    const res = await api.delete(`/lots/${id}`, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })

    notify.show(res.data.message || 'Parking lot deleted', 'success')
    fetchLots()
  } catch (err) {
    notify.show(err.response?.data?.error || 'Failed to delete lot', 'error')
  }
}

async function updateLot(formData) {
  try {
    const res = await api.put(`/lots/${lotToEdit.value.id}`, formData, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })

    notify.show(res.data.message || 'Lot updated successfully', 'success')

    showEditModal.value = false
    fetchLots()
  } catch (err) {
    notify.show(err.response?.data?.error || 'Failed to update lot', 'error')
  }
}

async function createLot(formData) {
  try {
    const res = await api.post(`/lots`, formData, {
      headers: { Authorization: `Bearer ${auth.token}` },
    })

    notify.show(res.data.message || 'Parking lot created', 'success')

    showAddModal.value = false
    fetchLots()
  } catch (err) {
    notify.show(err.response?.data?.error || 'Failed to create lot', 'error')
  }
}

onMounted(fetchLots)
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-btn {
  background: #007bff;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-btn:hover {
  background: #0056b3;
}

.search-bar {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
}

.lots-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.text-muted {
  color: #6c757d;
  font-size: 14px;
}

.btn-primary {
  background: #007bff;
  border: none;
}

.btn-primary:hover {
  background: #0056b3;
}
</style>
