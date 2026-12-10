<script setup>
defineProps({
  slides: { type: Array, required: true },
})
</script>

<template>
  <section id="inicio">
    <div id="carruselLocal" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-indicators">
        <button
          v-for="(slide, indice) in slides"
          :key="slide.imagen"
          type="button"
          data-bs-target="#carruselLocal"
          :data-bs-slide-to="indice"
          :class="{ active: indice === 0 }"
          :aria-current="indice === 0 ? 'true' : null"
          :aria-label="`Diapositiva ${indice + 1}`"
        ></button>
      </div>
      <div class="carousel-inner">
        <div
          v-for="(slide, indice) in slides"
          :key="slide.imagen"
          class="carousel-item"
          :class="{ active: indice === 0 }"
        >
          <img :src="slide.imagen" class="d-block w-100 object-fit-cover" height="420" :alt="slide.titulo" />
          <div class="carousel-caption bg-dark bg-opacity-50 rounded-3 px-3">
            <h2 class="fw-bold">{{ slide.titulo }}</h2>
            <p class="d-none d-sm-block">{{ slide.texto }}</p>
          </div>
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#carruselLocal" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Anterior</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#carruselLocal" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Siguiente</span>
      </button>
    </div>
  </section>
</template>
