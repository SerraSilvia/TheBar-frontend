<!-- filepath: c:\projects\TheBarApp\src\pages\LoginPage.vue -->
<script setup>
import { useQuasar } from 'quasar'
import { useLogin } from 'src/composables/useLogin'

//  Obtenir la instancia de Quasar i el composable
const $q = useQuasar()
const { formData, errors, isLoading, showPassword, handleLogin, handleInputChange } = useLogin()

// Crear submit
const submitForm = async () => {
  const result = await handleLogin()

  if (result.success) {
    $q.notify({
      color: 'positive',
      message: `¡Bienvenido ${result.user.name}!`,
      position: 'top',
    })
  } else if (result.message) {
    $q.notify({
      color: 'negative',
      message: result.message,
      position: 'top',
    })
  }
}
</script>

<template>
  <q-page class="bg-cyber flex flex-center">
    <q-card flat class="login-card neon-border q-pa-lg text-white">
      <q-card-section class="text-center">
        <div class="text-h4 neon-text-pink text-weight-bold tracking-widest text-uppercase">
          Inicia sessió
        </div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="submitForm" class="q-gutter-md">
          <q-input
            dark
            v-model="formData.email"
            outlined
            label="Correu electrònic"
            type="email"
            autocomplete="email"
            color="cyan"
            :error="!!errors.email"
            :error-message="errors.email"
            @blur="handleInputChange('email')"
            @input="handleInputChange('email')"
            class="neon-input"
          >
            <template #prepend>
              <q-icon name="email" class="neon-text-cyan" />
            </template>
          </q-input>

          <q-input
            dark
            v-model="formData.password"
            outlined
            label="Contrasenya"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            color="cyan"
            :error="!!errors.password"
            :error-message="errors.password"
            @blur="handleInputChange('password')"
            @input="handleInputChange('password')"
            class="neon-input"
          >
            <template #prepend>
              <q-icon name="lock" class="neon-text-cyan" />
            </template>
            <template #append>
              <q-icon
                :name="showPassword ? 'visibility_off' : 'visibility'"
                class="cursor-pointer neon-text-cyan"
                @click="showPassword = !showPassword"
              />
            </template>
          </q-input>

          <q-btn
            type="submit"
            label="Accedir"
            class="neon-btn full-width q-mt-lg tracking-widest"
            size="lg"
            unelevated
            :loading="isLoading"
            :disable="isLoading"
          />
        </q-form>
      </q-card-section>

      <q-card-section class="text-center q-pt-none">
        <p class="text-grey-5 q-mt-md">
          No tens compte?
          <router-link to="/register" class="neon-text-cyan text-weight-medium custom-link">
            Registra't aquí
          </router-link>
        </p>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<style scoped>
/* Fons base fosc per mantenir coherència amb el layout */
.bg-cyber {
  background:
    radial-gradient(circle at center, rgba(255, 0, 255, 0.05) 0%, transparent 70%), #151515;
}

/* Targeta de login amb vora neó cian */
.login-card {
  padding: 20px;
  max-width: 400px;
  background-color: rgba(5, 5, 10, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid #00ffff;
  box-shadow:
    0 0 20px rgba(0, 255, 255, 0.15),
    inset 0 0 10px rgba(0, 255, 255, 0.05);
  border-radius: 12px;
}

/* Colors de text Neó pur (sense text-shadow per mantenir nitidesa) */
.neon-text-cyan {
  color: #99ffff !important;
}

.neon-text-pink {
  color: #ff99ff !important;
  text-shadow: 0 0 8px rgba(255, 0, 255, 0.5);
}

/* Espaiat de lletres tipus cartell */
.tracking-widest {
  letter-spacing: 0.15em;
}

/* Estils de l'enllaç de registre */
.custom-link {
  text-decoration: none;
  transition: text-shadow 0.3s ease;
}

.custom-link:hover {
  text-shadow: 0 0 8px #00ffff;
}

/* Botó estètica Neó Rosa */
.neon-btn {
  background: transparent !important;
  color: #ff00ff !important;
  border: 2px solid #ff00ff;
  border-radius: 8px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.neon-btn:hover {
  background: rgba(255, 0, 255, 0.1) !important;
  box-shadow: 0 0 15px rgba(255, 0, 255, 0.4);
  transform: translateY(-2px);
}

/* Customització dels inputs de Quasar per donar-los un toc neó en fer focus */
:deep(.q-field--outlined .q-field__control:before) {
  border-color: rgba(0, 255, 255, 0.3);
}

:deep(.q-field--outlined:hover .q-field__control:before) {
  border-color: #00ffff;
}

:deep(.q-field--focused.q-field--outlined .q-field__control:after) {
  border-color: #00ffff;
  box-shadow: 0 0 8px rgba(0, 255, 255, 0.4);
}
</style>
