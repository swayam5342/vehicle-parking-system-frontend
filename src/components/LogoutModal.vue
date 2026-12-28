<template>
  <div class="content">
    <h3>Confirm Logout</h3>
    <p>Are you sure you want to logout?</p>

    <div class="buttons">
      <button class="cancel" @click="$emit('cancel')">Cancel</button>
      <button class="logout" @click="$emit('confirm')">Logout</button>
    </div>
  </div>
</template>

<style scoped>
.content {
  text-align: center;
}
.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}
.cancel {
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  margin-right: 10px;
  border: none;
  background: #ccc;
  cursor: pointer;
}
.logout {
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  border: none;
  background: #dc3545;
  color: white;
  cursor: pointer;
}
</style>
