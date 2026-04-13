<template>
  <q-page padding class="bg-cyber">
    <div class="q-pa-md">
      <!-- Título de la página -->
      <h1 class="text-h4 text-weight-bold neon-text-pink tracking-widest q-mb-lg text-center">
        CARTA DE CÓCTELES
      </h1>

      <!-- Estado de Carga -->
      <div v-if="loading" class="flex flex-center q-py-xl">
        <q-spinner-cube color="cyan" size="5.5em" />
        <p class="q-mt-md text-cyan text-h6">Cargando bebidas...</p>
      </div>

      <!-- Estado de Error -->
      <div v-else-if="error" class="text-center q-py-xl">
        <q-icon name="error_outline" color="negative" size="4em" />
        <p class="text-negative text-h6 q-mt-md">{{ error }}</p>
      </div>

      <!-- Lista de Bebidas -->
      <div v-else-if="drinks.length > 0" class="row q-col-gutter-lg">
        <div v-for="drink in drinks" :key="drink.id" class="col-12 col-sm-6 col-md-4 col-lg-3">
          <!-- AÑADIDO: @click para navegar y cursor-pointer para feedback visual -->
          <q-card
            class="drink-card bg-black neon-border-cyan cursor-pointer"
            @click="goToDrinkDetail(drink.id)"
          >
            <q-img :src="drink.image || 'https://cdn.quasar.dev/img/material.png'" :ratio="1">
              <div
                class="absolute-bottom text-subtitle1 text-center text-weight-bold neon-text-pink card-title-bg"
              >
                {{ drink.name }}
              </div>
            </q-img>

            <q-card-section>
              <p class="text-grey-5">{{ drink.description }}</p>
            </q-card-section>

            <q-separator dark />

            <q-card-actions align="right" class="q-pa-md">
              <span class="text-h6 neon-text-cyan text-weight-bolder">{{ drink.price }}€</span>
              <q-space />
            </q-card-actions>
          </q-card>
        </div>
      </div>

      <!-- Estado sin bebidas -->
      <div v-else class="text-center q-py-xl">
        <q-icon name="no_drinks" color="info" size="4em" />
        <p class="text-info text-h6 q-mt-md">No hay cócteles disponibles en este momento.</p>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router' // AÑADIDO: Importar useRouter
import { useDrinks } from 'src/composables/useDrinks'

// AÑADIDO: Instancia del router
const router = useRouter()

// Usamos el composable para obtener la lógica y el estado
const { drinks, loading, error, fetchDrinks } = useDrinks()

// AÑADIDO: Función para navegar a la página de detalle
const goToDrinkDetail = (drinkId) => {
  router.push(`/drink/${drinkId}`)
}

// Llamamos a la función para obtener las bebidas cuando el componente se monta
onMounted(() => {
  fetchDrinks()
})
</script>

<style scoped>
.bg-cyber {
  background-color: #05050a;
}

.tracking-widest {
  letter-spacing: 0.15em;
}

.neon-text-pink {
  color: #ff00ff !important;
  text-shadow:
    0 0 5px #ff00ff,
    0 0 10px #ff00ff;
}

.neon-text-cyan {
  color: #00ffff !important;
  text-shadow:
    0 0 5px #00ffff,
    0 0 10px #00ffff;
}

.drink-card {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  border-radius: 8px;
  overflow: hidden;
}

.drink-card:hover {
  transform: translateY(-10px);
  box-shadow:
    0 10px 20px rgba(0, 255, 255, 0.3),
    0 0 30px rgba(255, 0, 255, 0.2);
}

.neon-border-cyan {
  border: 1px solid rgba(0, 255, 255, 0.5);
}

.card-title-bg {
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}
</style>
