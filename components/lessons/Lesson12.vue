<script setup>
import { ref } from 'vue'

const started = ref(false)
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 12</span>

    <div v-if="!started">
      <h2>Aún no se han aprobado apoyos</h2>
      <button class="btn btn-sm btn-success mt-2" @click="started = true">Iniciar</button>
    </div>

    <div v-else>
      <h2>Hola de parte de los padres</h2>
    </div>
  </div>
</template>
