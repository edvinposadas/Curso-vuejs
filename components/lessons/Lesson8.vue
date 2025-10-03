<script setup>
import { ref, computed } from 'vue'

let id = 0

// ↙️ lista base para poder reiniciar
const baseTodos = () => ([
  { id: 0, text: 'Learn HTML',        done: true  },
  { id: 1, text: 'Learn JavaScript',  done: true  },
  { id: 2, text: 'Learn Vue',         done: false }
])

const newTodo = ref('')
const hideCompleted = ref(false)
const todos = ref(baseTodos())
id = todos.value.length // siguiente id

const filteredTodos = computed(() => {
  return hideCompleted.value
    ? todos.value.filter((t) => !t.done)
    : todos.value
})

function addTodo() {
  todos.value.push({ id: id++, text: newTodo.value, done: false })
  newTodo.value = ''
}

function removeTodo(todo) {
  todos.value = todos.value.filter((t) => t !== todo)
}

// 🔁 NUEVO: reiniciar a estado inicial
function resetTodos() {
  todos.value = baseTodos()
  id = todos.value.length
  newTodo.value = ''
  hideCompleted.value = false
}
</script>

<template>
  <form @submit.prevent="addTodo">
    <input v-model="newTodo" required placeholder="new todo">
    <button>Add Todo</button>
  </form>

  <ul>
    <li v-for="todo in filteredTodos" :key="todo.id">
      <input type="checkbox" v-model="todo.done">
      <span :class="{ done: todo.done }">{{ todo.text }}</span>
      <button @click="removeTodo(todo)">X</button>
    </li>
  </ul>

  <div class="d-flex gap-2">
    <button @click="hideCompleted = !hideCompleted">
      {{ hideCompleted ? 'Show all' : 'Hide completed' }}
    </button>
    <!-- 🔁 NUEVO -->
    <button type="button" @click="resetTodos">
      Reiniciar
    </button>
  </div>
</template>

<style scoped>
.done {
  text-decoration: line-through;
}
</style>
