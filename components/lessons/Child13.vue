<script setup>
defineProps({
  msg: { type: String, required: true }
})
</script>

<template>
  <div>
    <h3>Componente secundario</h3>
    <p class="lead">{{ msg }}</p>
  </div>
</template>
