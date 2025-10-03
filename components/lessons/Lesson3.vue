<script setup>
import { reactive } from 'vue'

const initial = () => ({ started: false })
const state = reactive(initial())

const startLesson = () => { state.started = true }
const reset = () => Object.assign(state, initial())
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 3</span>

    <h2 :class="{ 'text-danger': state.started }">Hazme rojo</h2>

    <div class="mt-2">
      <button v-if="!state.started" class="btn btn-sm btn-success" @click="startLesson">Iniciar</button>
      <button v-else class="btn btn-sm btn-outline-danger" @click="reset">Reiniciar</button>
    </div>
  </div>
</template>
