<script setup>
import NavBar from './components/NavBar.vue'
import Carrusel from './components/Carrusel.vue'
import Carta from './components/Carta.vue'
import Horario from './components/Horario.vue'
import Contacto from './components/Contacto.vue'
import PieDePagina from './components/PieDePagina.vue'
import { categorias, productos, horario, slides } from './data/carta'
</script>

<template>
  <NavBar />
  <main class="pt-5">
    <Carrusel :slides="slides" />
    <Carta :productos="productos" :categorias="categorias" />
    <Horario :horario="horario" />
    <Contacto />
  </main>
  <PieDePagina />
</template>