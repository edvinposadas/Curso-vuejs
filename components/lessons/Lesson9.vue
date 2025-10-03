<script setup>
import { reactive } from 'vue'

const state = reactive({
  started: false
})

const startLesson = () => {
  state.started = true
}

// NUEVO: reiniciar
const resetLesson = () => {
  state.started = false
}
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 9</span>

    <h2>{{ state.started ? '¡montado!' : 'hola' }}</h2>

    <button
      class="btn btn-sm btn-success mt-2"
      v-if="!state.started"
      @click="startLesson"
    >
      Iniciar
    </button>

    <!-- NUEVO: botón de reinicio cuando ya inició -->
    <button
      class="btn btn-sm btn-outline-danger mt-2"
      v-if="state.started"
      @click="resetLesson"
    >
      Reiniciar
    </button>
  </div>
</template>
