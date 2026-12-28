<template>
  <div>
    <Notification />
    <Navbar />
    <router-view />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Notification from './components/Notification.vue'
</script>

<style>
body {
  background-color: #f8f9fa;
}
</style>
