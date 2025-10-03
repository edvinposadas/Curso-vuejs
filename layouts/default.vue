<template>
  <div>
    <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
      <div class="container">
        <NuxtLink class="navbar-brand fw-semibold" to="/">Menu</NuxtLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbar" aria-controls="navbar" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbar">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Lecciones
              </a>
              <ul class="dropdown-menu">
              <li><NuxtLink class="dropdown-item" to="/lessons/1">Lección 1</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/2">Lección 2</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/3">Lección 3</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/4">Lección 4</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/5">Lección 5</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/6">Lección 6</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/7">Lección 7</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/8">Lección 8</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/9">Lección 9</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/10">Lección 10</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/11">Lección 11</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/12">Lección 12</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/13">Lección 13</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/14">Lección 14</NuxtLink></li>
              <li><NuxtLink class="dropdown-item" to="/lessons/15">Lección 15</NuxtLink></li>
              </ul>
            </li>
          </ul>
          <div class="d-flex small text-muted">
            <span>Bootstrap 5 + Nuxt 3</span>
          </div>
        </div>
      </div>
    </nav>
    <main class="container py-4">
      <slot />
    </main>
  </div>
</template>
