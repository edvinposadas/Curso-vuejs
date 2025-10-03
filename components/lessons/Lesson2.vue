<script setup>
import { reactive } from 'vue'

const initial = () => ({ started: false, count: 0 })
const state = reactive(initial())

const startLesson = () => { state.started = true }
const reset = () => Object.assign(state, initial())
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 2</span>

    <div v-if="!state.started">
      <h2>Hazme dinámico!</h2>
      <button class="btn btn-sm btn-success mt-2" @click="startLesson">Iniciar</button>
    </div>

    <div v-else>
      <h2>¡Hola Mundo!</h2>
      <p class="lead">El conteo es: {{ state.count }}</p>

      <button class="btn btn-sm btn-outline-danger mt-2" @click="reset">Reiniciar</button>
    </div>
  </div>
</template>
