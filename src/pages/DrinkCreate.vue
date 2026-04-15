<template>
  <q-page padding class="bg-cyber">
    <div class="q-pa-md" style="max-width: 800px; margin: 0 auto">
      <h1 class="text-h5 text-weight-bold neon-text-pink tracking-widest q-mb-lg text-center">
        AFEGIR NOU CÒCTEL
      </h1>

      <q-form @submit.prevent="submitForm" class="q-gutter-md">
        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model="form.name"
          label="Nom del Còctel"
          label-color="cyan"
          lazy-rules
        />

        <q-select
          dark
          standout="bg-grey-9 text-white"
          v-model="form.type_id"
          :options="typeOptions"
          label="Tipus de Beguda"
          label-color="cyan"
          emit-value
          map-options
        />

        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model.number="form.price"
          label="Preu (€)"
          label-color="cyan"
          type="number"
          step="0.01"
        />

        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model="form.description"
          label="Descripció"
          label-color="cyan"
          type="textarea"
        />

        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model="form.ingredients"
          label="Ingredients"
          label-color="cyan"
          type="textarea"
        />

        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model="form.image"
          label="URL de la Imatge"
          label-color="cyan"
        />

        <div class="q-mt-xl flex justify-end">
          <q-btn
            label="Crear Còctel"
            type="submit"
            class="neon-button-pink"
            size="lg"
            :loading="loading"
            unelevated
          />
        </div>
      </q-form>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useDrinkCreate } from 'src/composables/useDrinkCreate'

const { loading, handleCreateDrink } = useDrinkCreate()

const form = ref({
  name: '',
  type_id: null,
  price: null,
  description: '',
  ingredients: '',
  image: '',
})

// NOTA: Estos valores deberían venir de la API en un futuro.
// Por ahora, los hardcodeamos basándonos en la estructura de tu BD.
const typeOptions = [
  { label: 'Amb Alcohol', value: 1 },
  { label: 'Sense Alcohol', value: 2 },
]

const submitForm = () => {
  handleCreateDrink(form.value)
}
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
  text-shadow: 0 0 7px #ff00ff;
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
