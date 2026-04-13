<template>
  <q-page padding class="bg-cyber text-white">
    <div class="q-pa-md">
      <q-btn
        to="/drinks"
        label="Tornar a la llista"
        icon="arrow_back"
        class="neon-text-cyan q-mb-lg"
        flat
      />

      <!-- Estado de Carga -->
      <div v-if="loading" class="flex flex-center column q-py-xl">
        <q-spinner-cube color="cyan" size="5.5em" />
        <p class="q-mt-md text-cyan text-h6">Buscant el teu còctel...</p>
      </div>

      <!-- Estado de Error -->
      <div v-else-if="error" class="text-center q-py-xl">
        <q-icon name="error_outline" color="negative" size="4em" />
        <p class="text-negative text-h6 q-mt-md">{{ error }}</p>
        <p v-if="error === 'Este cóctel no existe.'" class="text-grey-5">
          Seràs redirigit en uns segons...
        </p>
      </div>

      <!-- Contenido del Detalle de la Bebida -->
      <div v-else-if="drink" class="drink-detail-layout">
        <!-- Columna de la Imagen -->
        <div class="drink-image-container">
          <q-img
            :src="drink.image || 'https://cdn.quasar.dev/img/material.png'"
            class="drink-image"
            :ratio="1"
          />
        </div>

        <!-- Columna de la Información -->
        <div class="drink-info">
          <h1 class="text-h3 text-weight-bolder neon-text-pink tracking-widest q-mt-none q-mb-sm">
            {{ drink.name }}
          </h1>
          <q-chip
            outline
            square
            :label="drink.type.name"
            class="neon-text-cyan neon-border-cyan q-mb-lg"
          />

          <p class="text-body1 text-grey-4">{{ drink.description }}</p>

          <h2 class="text-h5 neon-text-cyan q-mt-xl q-mb-sm">Ingredients</h2>
          <p class="text-body1 text-grey-5">{{ drink.ingredients }}</p>

          <div class="row items-center justify-between q-mt-xl">
            <span class="text-h4 neon-text-cyan text-weight-bolder">{{ drink.price }}€</span>
            <q-btn
              label="Afegir al carret"
              icon="add_shopping_cart"
              class="neon-button-pink"
              size="lg"
              unelevated
            />
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue'
import { useDrinkDetail } from 'src/composables/useDrinkDetail'

// Recibimos el ID de la ruta como prop
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

// Usamos el composable para la lógica
const { drink, loading, error, fetchDrink } = useDrinkDetail()

// Cuando el componente se monta, buscamos la bebida usando el ID de las props
onMounted(() => {
  fetchDrink(props.id)
})
</script>

<style scoped>
.bg-cyber {
  background-color: #05050a;
}
.tracking-widest {
  letter-spacing: 0.1em;
}
.neon-text-pink {
  color: #ff00ff !important;
  text-shadow:
    0 0 7px #ff00ff,
    0 0 10px #ff00ff;
}
.neon-text-cyan {
  color: #00ffff !important;
  text-shadow:
    0 0 7px #00ffff,
    0 0 10px #00ffff;
}
.neon-border-cyan {
  border: 1px solid #00ffff;
}

/* Layout de dos columnas para el detalle */
.drink-detail-layout {
  display: grid;
  grid-template-columns: 1fr; /* Una columna en móviles */
  gap: 2rem;
  margin-top: 2rem;
}

/* En pantallas más grandes, dos columnas */
@media (min-width: 1024px) {
  .drink-detail-layout {
    grid-template-columns: 2fr 3fr; /* Imagen más pequeña, texto más grande */
  }
}

.drink-image-container {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
}

.drink-image {
  border-radius: 12px;
  border: 2px solid #00ffff;
  box-shadow: 0 0 25px rgba(0, 255, 255, 0.4);
}

.neon-button-pink {
  background: #ff00ff;
  color: white;
  border-radius: 5px;
  text-shadow: 0 0 5px white;
  box-shadow: 0 0 15px #ff00ff;
  transition: all 0.3s ease;
}
.neon-button-pink:hover {
  background: #e600e6;
  box-shadow:
    0 0 25px #ff00ff,
    0 0 40px #ff00ff;
  transform: scale(1.05);
}
</style>
