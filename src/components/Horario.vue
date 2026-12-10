<script setup>
defineProps({
  horario: { type: Array, required: true },
})
</script>

<template>
  <section id="horario" class="py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6">
          <h2 class="text-center mb-4">Horario</h2>
          <div class="table-responsive">
            <table class="table table-striped table-hover align-middle">
              <caption>Horario de apertura de Café La Esquina</caption>
              <thead class="table-dark">
                <tr>
                  <th scope="col">Día</th>
                  <th scope="col">Apertura</th>
                  <th scope="col">Cierre</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="fila in horario" :key="fila.dia">
                  <th scope="row">{{ fila.dia }}</th>
                  <td>{{ fila.apertura }}</td>
                  <td>{{ fila.cierre }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
