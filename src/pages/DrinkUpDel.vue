<script setup>
import { ref, onMounted, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()

const drinkId = route.params.id
const isLoading = ref(true)
const isSubmitting = ref(false)

// Usamos reactive para el formulario para que sea más fácil de manejar
const formData = reactive({
  name: '',
  type_id: null,
  price: null,
  description: '',
  ingredients: '',
  image: '',
})

// Opciones para el select de tipo de bebida
const typeOptions = [
  { label: 'Amb Alcohol', value: 1 },
  { label: 'Sense Alcohol', value: 2 },
]

// --- Lógica de Carga ---
onMounted(async () => {
  try {
    const response = await api.get(`/api/products/${drinkId}`)
    const drink = response.data
    // Rellenamos el formulario con los datos obtenidos
    Object.assign(formData, drink)
  } catch (error) {
    console.error('Error fetching drink details:', error)
    $q.notify({
      color: 'negative',
      message: "No s'ha pogut carregar el còctel.",
      icon: 'error',
    })
    router.push('/drinks')
  } finally {
    isLoading.value = false
  }
})

// --- Lógica de Actualización ---
const handleUpdate = async () => {
  isSubmitting.value = true
  try {
    // La validación ahora se hace en el backend.
    // Simplemente enviamos los datos del formulario.
    await api.put(`/api/products/${drinkId}`, formData)
    $q.notify({
      color: 'positive',
      message: 'Còctel actualitzat correctament!',
      icon: 'check_circle',
    })
    router.push('/drinks')
  } catch (error) {
    console.error('Error updating drink:', error)
    const errorMessage = error.response?.data?.message || 'Error en actualitzar el còctel.'
    $q.notify({ color: 'negative', message: errorMessage, icon: 'error' })
  } finally {
    isSubmitting.value = false
  }
}

// --- Lógica de Eliminación ---
const handleDelete = () => {
  $q.dialog({
    title: 'Confirmar',
    message: `Estàs segur que vols eliminar el còctel "${formData.name}"? Aquesta acció no es pot desfer.`,
    persistent: true,
    ok: {
      label: 'Eliminar',
      color: 'negative',
      flat: true,
    },
    cancel: {
      label: 'Cancel·lar',
      flat: true,
    },
    class: 'neon-dialog',
  }).onOk(async () => {
    isSubmitting.value = true
    try {
      await api.delete(`/api/products/${drinkId}`)
      $q.notify({ color: 'info', message: 'Còctel eliminat correctament.' })
      router.push('/drinks')
    } catch (error) {
      console.error('Error deleting drink:', error)
      $q.notify({ color: 'negative', message: 'Error en eliminar el còctel.', icon: 'error' })
    } finally {
      isSubmitting.value = false
    }
  })
}
</script>

<template>
  <q-page class="page-container">
    <div v-if="isLoading" class="loading-container">
      <q-spinner-rings color="cyan" size="80px" />
      <p class="q-mt-md">Carregant dades del còctel...</p>
    </div>

    <div v-else class="form-container">
      <h1 class="form-title">Editar Còctel</h1>

      <q-form @submit.prevent="handleUpdate" class="q-gutter-md">
        <q-input
          dark
          filled
          v-model="formData.name"
          label="Nom del Còctel"
          lazy-rules
          :rules="[(val) => !!val || 'El nom és obligatori']"
          label-color="cyan"
        />

        <q-select
          dark
          filled
          v-model="formData.type_id"
          :options="typeOptions"
          label="Tipus de Beguda"
          emit-value
          map-options
          label-color="cyan"
        />

        <q-input
          dark
          filled
          type="number"
          v-model.number="formData.price"
          label="Preu (€)"
          step="0.01"
          lazy-rules
          :rules="[(val) => val > 0 || 'El preu ha de ser positiu']"
          label-color="cyan"
        />

        <q-input
          dark
          filled
          type="textarea"
          v-model="formData.description"
          label="Descripció"
          label-color="cyan"
        />

        <q-input
          dark
          filled
          type="textarea"
          v-model="formData.ingredients"
          label="Ingredients"
          label-color="cyan"
        />

        <q-input
          dark
          filled
          v-model="formData.image"
          label="URL de la Imatge"
          lazy-rules
          :rules="[(val) => (val && val.startsWith('http')) || 'Introdueix una URL vàlida']"
          label-color="cyan"
        />

        <div class="buttons-container q-mt-xl">
          <q-btn
            label="Guardar Canvis"
            type="submit"
            class="neon-btn-cyan"
            :loading="isSubmitting"
            padding="10px 30px"
          />
          <q-btn
            label="Eliminar Còctel"
            @click="handleDelete"
            class="neon-btn-pink"
            :loading="isSubmitting"
            flat
          />
        </div>
      </q-form>
    </div>
  </q-page>
</template>

<style scoped>
.page-container {
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background-color: #05050a;
  color: white;
  min-height: calc(100vh - 50px);
}

.loading-container {
  text-align: center;
  margin-top: 100px;
}

.form-container {
  width: 100%;
  max-width: 600px;
  background: rgba(0, 0, 0, 0.3);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid #ff00ff;
  box-shadow: 0 0 20px rgba(255, 0, 255, 0.2);
}

.form-title {
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
  color: #ff99ff;
  text-shadow: 0 0 10px rgba(255, 0, 255, 0.7);
}

.buttons-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

/* Botones Neón */
.neon-btn-cyan {
  background: transparent !important;
  color: #00ffff !important;
  border: 2px solid #00ffff;
  border-radius: 8px;
  font-weight: bold;
  transition: all 0.3s ease;
}
.neon-btn-cyan:hover {
  background: rgba(0, 255, 255, 0.1) !important;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.4);
}

.neon-btn-pink {
  color: #ff99ff !important;
  font-weight: bold;
}
.neon-btn-pink:hover {
  text-shadow: 0 0 10px rgba(255, 0, 255, 0.7);
}

/* Estilo para el diálogo de confirmación */
:global(.neon-dialog) {
  background: #1a1a2e;
  color: white;
  border: 1px solid #ff00ff;
  box-shadow: 0 0 20px rgba(255, 0, 255, 0.3);
}
</style>
