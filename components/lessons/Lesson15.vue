<script setup>
import { ref, onBeforeUnmount } from 'vue'

const started = ref(false)   // para mostrar el mensaje de felicitación
const firing  = ref(false)   // indica si está lanzando confeti ahora mismo
let timerId = null

// Ajusta aquí la duración (5 segundos)
const DURATION_MS = 5000
// Frecuencia de ráfagas (cada 150ms)
const BURST_EVERY_MS = 150

const start = async () => {
  if (firing.value) return            // evita lanzarlo dos veces al mismo tiempo
  started.value = true
  firing.value = true

  // Cargar sólo en cliente
  const { default: JSConfetti } = await import('js-confetti')
  const js = new JSConfetti()

  const endAt = Date.now() + DURATION_MS

  // Ráfagas continuas hasta llegar a los 5s
  timerId = window.setInterval(() => {
    // Emojis
    js.addConfetti({
      emojis: ['🎉','🎊','✨','💥','⭐','🎈'],
      emojiSize: 32,
      confettiNumber: 120,
      spread: 360
    })
    // Confeti clásico adicional
    js.addConfetti({
      confettiNumber: 150,
      spread: 360
    })

    if (Date.now() >= endAt) {
      window.clearInterval(timerId)
      timerId = null
      firing.value = false
    }
  }, BURST_EVERY_MS)
}

onBeforeUnmount(() => {
  if (timerId) window.clearInterval(timerId)
})
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 15</span>

    <!-- Botón visible antes de iniciar o para relanzar cuando ya terminó -->
    <div v-if="!firing">
      <button class="btn btn-sm btn-success" @click="start">Iniciar</button>
    </div>

    <div v-if="started">
      <h2 class="fw-bold">🎉¡Enhorabuena felicidades!</h2>
      <p v-if="firing" class="text-muted">Lanzando confeti por 5 segundos…</p>
      <p v-else class="text-muted">Listo. Puedes volver a iniciar si quieres.</p>
    </div>
  </div>
</template>
