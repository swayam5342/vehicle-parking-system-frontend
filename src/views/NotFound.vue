<template>
  <div class="not-found">
    <h1>404</h1>
    <h2>Page Not Found</h2>
    <p>The page you are looking for doesn’t exist or was moved.</p>

    <div class="actions">
      <RouterLink to="/" class="btn">Go Home</RouterLink>
      <RouterLink to="/dashboard" class="btn btn-alt">Dashboard</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.not-found {
  text-align: center;
  padding: 80px 20px;
  color: #333;
}

h1 {
  font-size: 120px;
  font-weight: bold;
  margin: 0;
  color: #dc3545;
}

h2 {
  font-size: 32px;
  margin-bottom: 10px;
}

p {
  font-size: 16px;
  color: #666;
  margin-bottom: 30px;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.btn {
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 6px;
  text-decoration: none;
  background-color: #007bff;
  color: white;
  transition: 0.3s;
}

.btn:hover {
  background-color: #0056b3;
}

.btn-alt {
  background-color: #28a745;
}

.btn-alt:hover {
  background-color: #1e7e34;
}
</style>
