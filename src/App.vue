<script setup>
import NavBar from './components/NavBar.vue'
import Carrusel from './components/Carrusel.vue'
import { slides } from './data/carta'
</script>

<template>
  <NavBar />
  <main class="pt-5">
    <Carrusel :slides="slides" />
  </main>
</template>