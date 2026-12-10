<script setup>
const enlaces = [
  { href: '#inicio', texto: 'Inicio' },
  { href: '#carta', texto: 'Carta' },
  { href: '#horario', texto: 'Horario' },
  { href: '#contacto', texto: 'Contacto' },
]
</script>

<template>
  <nav class="navbar navbar-expand-md fixed-top bg-dark shadow" data-bs-theme="dark">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center gap-2" href="#inicio">
        <span class="badge rounded-circle bg-warning text-dark fs-6 p-2">LE</span>
        <span class="fw-bold">Café La Esquina</span>
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#menu"
        aria-controls="menu"
        aria-expanded="false"
        aria-label="Abrir menú"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item" v-for="enlace in enlaces" :key="enlace.href">
            <a class="nav-link" :href="enlace.href">{{ enlace.texto }}</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
