<script setup>
import { ref } from 'vue'
import Child14 from '~/components/lessons/Child14.vue'

const started = ref(false)
const message = ref('Contenido de respaldo')

const startLesson = () => {
  started.value = true
  message.value = 'Mensaje: de los padres'
}
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 14</span>

    <Child14 :msg="message" />

    <button
      v-if="!started"
      class="btn btn-sm btn-success mt-2"
      @click="startLesson"
    >
      Iniciar
    </button>
  </div>
</template>
