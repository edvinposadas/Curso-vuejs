<script setup>
import { ref } from 'vue'
import Child11 from '~/components/lessons/Child11.vue' // import explícito

const started = ref(false)
const startLesson = () => { started.value = true }
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 11</span>

    <button v-if="!started" class="btn btn-sm btn-success" @click="startLesson">
      Iniciar
    </button>

    <div v-else>
      <Child11 />
    </div>
  </div>
</template>
