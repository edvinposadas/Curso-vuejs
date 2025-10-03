<script setup>
import { ref } from 'vue'

const count = ref(0)
function increment () {
  count.value++
}

// Nuevo: reiniciar contador
function reset () {
  count.value = 0
}
</script>

<template>
  <div>
    <button @click="increment">
      Count is: {{ count }}
    </button>

    <!-- Botón de reinicio debajo -->
    <div style="margin-top: 8px;">
      <button @click="reset">Reiniciar</button>
    </div>
  </div>
</template>
