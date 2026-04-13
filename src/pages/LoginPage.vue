<!-- filepath: c:\projects\TheBarApp\src\pages\LoginPage.vue -->
<script setup>
import { useQuasar } from 'quasar'
import { useLogin } from 'src/composables/useLogin'

// 1. Obtener la instancia de Quasar y el composable (sin pasarle nada)
const $q = useQuasar()
const { formData, errors, isLoading, showPassword, handleLogin, handleInputChange } = useLogin()

// 2. Crear una función 'submit' que orqueste todo
const submitForm = async () => {
  const result = await handleLogin() // Llama a la lógica del composable

  // 3. Si el resultado es exitoso, muestra la notificación de bienvenida
  if (result.success) {
    $q.notify({
      color: 'positive',
      message: `¡Bienvenido ${result.user.name}!`,
      position: 'top',
    })
  }
  // 4. Si hay un mensaje de error, muéstralo
  else if (result.message) {
    $q.notify({
      color: 'negative',
      message: result.message,
      position: 'top',
    })
  }
  // (Si la validación falla, los errores ya se muestran en el formulario,
  // por lo que no siempre habrá un 'result.message')
}
</script>

<template>
  <q-page class="login-page flex flex-center">
    <q-card flat class="login-card q-pa-lg text-white">
      <!-- Título -->
      <q-card-section class="text-center">
        <div class="text-h4 text-grey-4">Inicia sesión</div>
      </q-card-section>

      <!-- Formulario -->
      <q-card-section>
        <!-- El formulario ahora llama a 'submitForm' -->
        <q-form @submit.prevent="submitForm" class="q-gutter-md">
          <!-- Email Input -->
          <q-input
            dark
            v-model="formData.email"
            outlined
            label="Email"
            type="email"
            autocomplete="email"
            :error="!!errors.email"
            :error-message="errors.email"
            @blur="handleInputChange('email')"
            @input="handleInputChange('email')"
          >
            <template #prepend>
              <q-icon name="email" />
            </template>
          </q-input>

          <!-- Password Input -->
          <q-input
            dark
            v-model="formData.password"
            outlined
            label="Contraseña"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            :error="!!errors.password"
            :error-message="errors.password"
            @blur="handleInputChange('password')"
            @input="handleInputChange('password')"
          >
            <template #prepend>
              <q-icon name="lock" />
            </template>
            <template #append>
              <q-icon
                :name="showPassword ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="showPassword = !showPassword"
              />
            </template>
          </q-input>

          <!-- Submit Button -->
          <q-btn
            type="submit"
            color="primary"
            text-color="white"
            label="Acceder"
            class="full-width q-mt-lg"
            size="lg"
            unelevated
            :loading="isLoading"
            :disable="isLoading"
          />
        </q-form>
      </q-card-section>

      <!-- Footer Links -->
      <q-card-section class="text-center q-pt-none">
        <p class="text-grey-5">
          ¿No tienes cuenta?
          <router-link to="/register" class="text-primary text-weight-medium">
            Regístrate aquí
          </router-link>
        </p>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<style scoped>
.login-page {
  background: #151515;
  min-height: 100vh;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background-color: #151515;
  backdrop-filter: blur(10px);
}

.text-primary {
  color: #1976d2 !important;
}

a.text-primary:hover {
  text-decoration: underline;
}

.q-input {
  transition: transform 0.2s ease;
}

.q-input:focus-within {
  transform: translateY(-2px);
}

.q-btn {
  transition:
    background-color 0.3s ease,
    transform 0.2s ease;
}

.q-btn:hover {
  transform: translateY(-2px);
}
</style>
