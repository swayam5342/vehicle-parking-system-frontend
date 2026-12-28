<template>
  <button @click="show = true" class="btn btn-primary">Open Popup</button>

  <Modal :is-open="show" @close="show = false">
    <h3>Popup Content</h3>
    <p>This is displayed on top of the page.</p>
  </Modal>
</template>

<script setup>
import { ref } from 'vue'
import Modal from '@/components/Modal.vue'

const show = ref(false)
</script>
