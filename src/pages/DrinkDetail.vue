<script setup>
import { onMounted } from 'vue'
import { useDrinkDetail } from 'src/composables/useDrinkDetail'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const { drink, loading, error, fetchDrink } = useDrinkDetail()

onMounted(() => {
  fetchDrink(props.id)
})
</script>

<template>
  <q-page padding class="bg-cyber">
    <div class="q-pa-md" style="max-width: 600px; margin: 0 auto">
      <q-btn
        to="/drinks"
        label="Tornar a la llista"
        icon="arrow_back"
        class="neon-text-cyan q-mb-lg"
        flat
      />
      <h1
        class="text-h5 neon-text-pink tracking-widest q-mt-none q-mb-lg text-center text-uppercase"
      >
        Detall de la beguda
      </h1>

      <div v-if="loading" class="flex flex-center column q-py-xl">
        <q-spinner-cube color="cyan" size="5.5em" />
        <p class="q-mt-md text-cyan text-h6">Buscant el teu còctel...</p>
      </div>

      <div v-else-if="error" class="text-center q-py-xl">
        <q-icon name="error_outline" color="negative" size="4em" />
        <p class="text-negative text-h6 q-mt-md">{{ error }}</p>
        <p v-if="error === 'Este cóctel no existe.'" class="text-grey-5">
          Seràs redirigit en uns segons...
        </p>
      </div>

      <q-card v-else-if="drink" class="drink-card bg-black">
        <q-img :src="drink.image || 'https://cdn.quasar.dev/img/material.png'" :ratio="1">
          <div
            class="absolute-bottom text-h5 text-center text-weight-bold neon-text-pink card-title-bg"
          >
            {{ drink.name }}
          </div>
        </q-img>

        <q-card-section>
          <h2
            class="text-subtitle1 text-weight-bold neon-text-cyan tracking-widest q-mt-md q-mb-xs text-uppercase"
          >
            Descripció
          </h2>
          <p class="text-grey-5 text-body1">{{ drink.description }}</p>

          <h2
            class="text-subtitle1 text-weight-bold neon-text-cyan tracking-widest q-mt-md q-mb-xs text-uppercase"
          >
            Ingredients
          </h2>
          <p class="text-grey-5">{{ drink.ingredients }}</p>
        </q-card-section>

        <q-separator dark />

        <q-card-actions class="q-pa-md row justify-between items-center">
          <span
            class="text-caption text-weight-bold text-uppercase tracking-widest"
            :class="drink.type?.name === 'Amb Alcohol' ? 'neon-text-pink' : 'neon-text-cyan'"
          >
            {{ drink.type?.name || 'Desconegut' }}
          </span>

          <span class="text-h5 neon-text-cyan text-weight-bolder"> Preu: {{ drink.price }}€ </span>
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<style scoped>
.bg-cyber {
  background-color: #05050a;
  min-height: 100vh;
}

.tracking-widest {
  letter-spacing: 0.15em;
}

.neon-text-pink {
  color: #ff99ff;
  text-shadow:
    0 0 2px #000,
    0 0 5px #ff00ff,
    0 0 10px #ff00ff;
}

.neon-text-cyan {
  color: #99ffff;
  text-shadow:
    0 0 2px #000,
    0 0 5px #00ffff,
    0 0 10px #00ffff;
}

/* Tarjeta con los mismos estilos, pero le quitamos el hover de saltar
   porque al ser el detalle no hace falta que parezca clicable */
.drink-card {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(0, 255, 255, 0.3) !important;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.15); /* Brillo base constante */
}

.card-title-bg {
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}
</style>
