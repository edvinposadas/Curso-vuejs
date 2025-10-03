<script setup>
import { ref } from 'vue'

const todo = ref(null)
const started = ref(false)
const currentId = ref(1)

const fetchTodo = async () => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${currentId.value}`)
  const data = await res.json()
  todo.value = {
    "ID de usuario": data.userId,
    "id": data.id,
    "título": data.title,
    "completado": data.completed ? "verdadero" : "falso"
  }
}

const startLesson = async () => {
  started.value = true
  currentId.value = 1
  await fetchTodo()
}

const nextTodo = async () => {
  currentId.value++
  await fetchTodo()
}
</script>

<template>
  <div>
    <span class="badge text-bg-primary mb-2">Lección 10</span>

    <!-- Antes de iniciar -->
    <div v-if="!started">
      <button class="btn btn-sm btn-success" @click="startLesson">Iniciar</button>
    </div>

    <!-- Después de iniciar -->
    <div v-else>
      <h2>Identificación de todo: {{ todo?.id }}</h2>
      <button class="btn btn-outline-secondary btn-sm mb-2" @click="nextTodo">
        Obtener la siguiente tarea pendiente
      </button>
      <pre>{{ JSON.stringify(todo, null, 2) }}</pre>
    </div>
  </div>
</template>
