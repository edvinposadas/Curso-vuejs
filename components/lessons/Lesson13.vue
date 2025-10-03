<script setup>
import { ref } from 'vue'
import Child13 from '~/components/lessons/Child13.vue'  // import explícito

const started = ref(false)
const message = ref('Aún no hay mensajes para niños')

const startLesson = () => {
  started.value = true
  message.value = 'Hola de niño'
}
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 13</span>

    <Child13 :msg="message" />

    <button
      v-if="!started"
      class="btn btn-sm btn-success mt-2"
      @click="startLesson"
    >
      Iniciar
    </button>
  </div>
</template>
