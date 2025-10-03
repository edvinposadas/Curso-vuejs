<template>
  <div class="py-3">
    <h1 class="mb-3">
      <span class="text-purple">Bienvenido: </span> al "Curso de 15 Lecciones Vue (Nuxt)"
    </h1>

    <p class="lead">
      Usa el menú para abrir cada una de las lecciones desde la
      <NuxtLink to="/lessons/1">lección 1</NuxtLink>
      hasta la
      <NuxtLink to="/lessons/15">lección 15</NuxtLink>.
    </p>
  </div>
</template>

<style scoped>
.text-purple { color: #6f42c1; } /* morado */
</style>
