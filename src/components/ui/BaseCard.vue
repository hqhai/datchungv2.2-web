<template>
  <div class="card glass-panel">
    <slot />
  </div>
</template>

<style scoped>
.card {
  padding: 1.5rem;
  transition: transform 0.2s;
  display: flex;
  flex-direction: column;
}
</style>
