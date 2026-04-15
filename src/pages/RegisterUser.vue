<template>
  <q-page padding class="bg-cyber flex flex-center">
    <div class="q-pa-md" style="width: 100%; max-width: 500px">
      <h1 class="text-h5 text-weight-bold neon-text-pink tracking-widest q-mb-lg text-center">
        REGISTRE D'USUARI
      </h1>

      <q-form @submit.prevent="submitForm" class="q-gutter-md">
        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model="form.email"
          label="Correu Electrònic"
          label-color="cyan"
          type="email"
          lazy-rules
          :rules="[(val) => (!!val && /.+@.+\..+/.test(val)) || 'Introdueix un email vàlid']"
        >
          <template v-slot:prepend>
            <q-icon name="email" color="cyan" />
          </template>
        </q-input>

        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model="form.password"
          label="Contrasenya"
          label-color="cyan"
          type="password"
          lazy-rules
          :rules="[
            (val) => (val && val.length >= 6) || 'La contrasenya ha de tenir almenys 6 caràcters',
          ]"
        >
          <template v-slot:prepend>
            <q-icon name="lock" color="cyan" />
          </template>
        </q-input>

        <q-input
          dark
          standout="bg-grey-9 text-white"
          v-model="form.passwordConfirm"
          label="Confirmar Contrasenya"
          label-color="cyan"
          type="password"
          lazy-rules
          :rules="[(val) => val === form.password || 'Les contrasenyes no coincideixen']"
        >
          <template v-slot:prepend>
            <q-icon name="lock_reset" color="cyan" />
          </template>
        </q-input>

        <div class="q-mt-xl flex justify-end">
          <q-btn
            label="Crear Compte"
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
import { useQuasar } from 'quasar'
// En un futuro, crearíamos un composable 'useRegister'
// import { useRegister } from 'src/composables/useRegister'

const $q = useQuasar()
// const { loading, handleRegister } = useRegister()

const form = ref({
  email: '',
  password: '',
  passwordConfirm: '',
})

const loading = ref(false) // Placeholder

const submitForm = () => {
  // Aquí llamaríamos a handleRegister(form.value)
  console.log('Datos del formulario:', form.value)
  loading.value = true
  setTimeout(() => {
    $q.notify({
      color: 'positive',
      message: 'Compte creat! Ara pots iniciar sessió.',
      icon: 'check_circle',
    })
    loading.value = false
  }, 1500)
}
</script>

<style scoped>
h1 {
  margin-bottom: 80px;
}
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
