<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useDrinks } from 'src/composables/useDrinks'
import { useAuth } from 'src/composables/useAuth'
import { api } from 'boot/axios'

const router = useRouter()
const $q = useQuasar()
const { drinks, loading, error, fetchDrinks } = useDrinks()
const { isAdmin } = useAuth()

// --- Navegación ---
const goToDrinkDetail = (drinkId) => {
  router.push(`/drink/${drinkId}`)
}

const goToEditPage = (drinkId) => {
  router.push(`/drink/${drinkId}/edit`)
}

// --- Lógica de Eliminación ---
const handleDelete = (drinkId, drinkName) => {
  $q.dialog({
    title: 'Confirmar Eliminació',
    message: `Estàs segur que vols eliminar el còctel "<strong>${drinkName}</strong>"?<br/><span class="text-negative">Aquesta acció no es pot desfer.</span>`,
    html: true, // Permite usar HTML en el mensaje
    persistent: true,
    ok: {
      label: 'Eliminar',
      color: 'negative',
      unelevated: true,
    },
    cancel: {
      label: 'Cancel·lar',
      flat: true,
    },
    class: 'neon-dialog', // Reutilizamos el estilo del diálogo
  }).onOk(async () => {
    try {
      await api.delete(`/api/products/${drinkId}`)
      $q.notify({
        color: 'positive',
        message: `"${drinkName}" ha sigut eliminat correctament.`,
        icon: 'check_circle',
      })
      // Refrescamos la lista de bebidas para que desaparezca la eliminada
      fetchDrinks()
    } catch (err) {
      console.error('Error deleting drink:', err)
      $q.notify({
        color: 'negative',
        message: 'Error en eliminar el còctel.',
        icon: 'error',
      })
    }
  })
}

onMounted(() => {
  fetchDrinks()
})
</script>

<template>
  <q-page padding class="bg-cyber">
    <div class="q-pa-md">
      <h1 class="text-h4 text-weight-bold neon-text-pink tracking-widest q-mb-lg text-center">
        CARTA DE CÒCTELS
      </h1>

      <div v-if="loading" class="flex flex-center q-py-xl">
        <q-spinner-cube color="cyan" size="5.5em" />
        <p class="q-mt-md text-cyan text-h6">Carregant begudes...</p>
      </div>

      <div v-else-if="error" class="text-center q-py-xl">
        <q-icon name="error_outline" color="negative" size="4em" />
        <p class="text-negative text-h6 q-mt-md">{{ error }}</p>
      </div>

      <div v-else-if="drinks.length > 0" class="row q-col-gutter-lg">
        <div v-for="drink in drinks" :key="drink.id" class="col-12 col-sm-6 col-md-4 col-lg-3">
          <q-card class="drink-card bg-black">
            <q-img
              :src="drink.image || 'https://cdn.quasar.dev/img/material.png'"
              :ratio="1"
              class="cursor-pointer"
              @click="goToDrinkDetail(drink.id)"
            >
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

            <q-card-actions class="q-pa-md row justify-between items-center">
              <span
                class="text-caption text-weight-bold text-uppercase tracking-widest"
                :class="drink.type?.name === 'Amb Alcohol' ? 'neon-text-pink' : 'neon-text-cyan'"
              >
                {{ drink.type?.name || 'Desconegut' }}
              </span>
              <span class="text-h6 neon-text-cyan text-weight-bolder"> {{ drink.price }}€ </span>
            </q-card-actions>

            <!-- BOTONES DE ADMIN -->
            <q-card-actions v-if="isAdmin" align="right" class="bg-grey-10 q-pa-sm">
              <q-btn flat round icon="edit" class="neon-text-cyan" @click="goToEditPage(drink.id)">
                <q-tooltip class="bg-primary">Editar</q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                icon="delete"
                class="neon-text-pink"
                @click="handleDelete(drink.id, drink.name)"
              >
                <q-tooltip class="bg-primary">Eliminar</q-tooltip>
              </q-btn>
            </q-card-actions>
          </q-card>
        </div>
      </div>

      <div v-else class="text-center q-py-xl">
        <q-icon name="no_drinks" color="info" size="4em" />
        <p class="text-info text-h6 q-mt-md">No hay cócteles disponibles en este momento.</p>
      </div>
    </div>
  </q-page>
</template>

<style scoped>
.bg-cyber {
  background-color: #05050a;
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

.drink-card {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(0, 255, 255, 0.1);
}

.drink-card:hover {
  transform: translateY(-10px);
  box-shadow:
    0 10px 20px rgba(0, 255, 255, 0.3),
    0 0 30px rgba(255, 0, 255, 0.2);
}

.card-title-bg {
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}

/* Estilo para el diálogo de confirmación (Global para que Quasar lo encuentre) */
:global(.neon-dialog) {
  background: #1a1a2e;
  color: white;
  border: 1px solid #ff00ff;
  box-shadow: 0 0 20px rgba(255, 0, 255, 0.3);
}
</style>
