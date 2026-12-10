<script setup>
import { computed, ref } from 'vue'
import Producto from './Producto.vue'

const props = defineProps({
  productos: { type: Array, required: true },
  categorias: { type: Array, required: true },
})

const categoriaActiva = ref('todos')

const productosFiltrados = computed(() => {
  if (categoriaActiva.value === 'todos') return props.productos
  return props.productos.filter((producto) => producto.categoria === categoriaActiva.value)
})
</script>

<template>
  <section id="carta" class="py-5 bg-light">
    <div class="container">
      <h2 class="text-center mb-4">Nuestra carta</h2>
      <ul class="nav nav-tabs justify-content-center mb-4">
        <li class="nav-item">
          <button
            class="nav-link"
            :class="{ active: categoriaActiva === 'todos' }"
            type="button"
            @click="categoriaActiva = 'todos'"
          >
            Todo
          </button>
        </li>
        <li class="nav-item" v-for="categoria in categorias" :key="categoria.id">
          <button
            class="nav-link"
            :class="{ active: categoriaActiva === categoria.id }"
            type="button"
            @click="categoriaActiva = categoria.id"
          >
            {{ categoria.nombre }}
          </button>
        </li>
      </ul>
      <div class="row g-4">
        <div class="col-12 col-md-6 col-lg-4 col-xl-3" v-for="producto in productosFiltrados" :key="producto.id">
          <Producto :producto="producto" />
        </div>
      </div>
    </div>
  </section>
</template>
