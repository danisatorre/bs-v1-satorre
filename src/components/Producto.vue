<script setup>
import { computed } from 'vue'

const props = defineProps({
  producto: { type: Object, required: true },
})

const formatoEuros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

const precio = computed(() => formatoEuros.format(props.producto.precio))
</script>

<template>
  <article class="card h-100 shadow-sm border-0">
    <img :src="producto.imagen" class="card-img-top" :alt="producto.nombre" />
    <div class="card-body d-flex flex-column">
      <div class="mb-2">
        <span v-if="producto.nuevo" class="badge text-bg-danger me-1">Nuevo</span>
        <span v-if="producto.vegano" class="badge text-bg-success">Vegano</span>
      </div>
      <h3 class="card-title h5">{{ producto.nombre }}</h3>
      <p class="card-text text-secondary">{{ producto.descripcion }}</p>
      <p class="fs-5 fw-bold text-warning-emphasis mt-auto mb-0">{{ precio }}</p>
    </div>
  </article>
</template>
