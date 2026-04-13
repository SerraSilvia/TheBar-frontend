<template>
  <q-layout view="hHh lpR fFf" class="bg-cyber text-white">
    <q-header class="bg-black neon-bottom-border">
      <q-toolbar>
        <q-btn dense flat round icon="menu" class="neon-text-cyan" @click="toggleLeftDrawer" />

        <q-toolbar-title class="neon-text-pink text-weight-bold tracking-widest flex items-center">
          <q-icon name="home" class="q-mr-sm" />
          NEON BAR
        </q-toolbar-title>

        <!-- Botón de Logout en la cabecera (visible en pantallas grandes) -->
        <q-btn
          v-if="isLoggedIn"
          @click="handleLogout"
          flat
          round
          dense
          icon="logout"
          class="neon-text-cyan gt-sm"
        >
          <q-tooltip class="bg-primary">Cerrar Sesión</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer show-if-above v-model="leftDrawerOpen" side="left" class="bg-black neon-right-border">
      <q-list padding class="text-cyan text-weight-medium">
        <q-item-label header class="neon-text-pink tracking-widest">SISTEMA</q-item-label>

        <q-item clickable v-ripple to="/drinks" active-class="neon-active-item">
          <q-item-section avatar>
            <q-icon name="local_bar" />
          </q-item-section>
          <q-item-section>Els nostres còctels</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/about" active-class="neon-active-item">
          <q-item-section avatar>
            <q-icon name="info" />
          </q-item-section>
          <q-item-section>Qui som</q-item-section>
        </q-item>

        <q-separator dark class="q-my-md" />

        <!-- Lógica condicional para Login/Logout -->
        <q-item v-if="!isLoggedIn" clickable v-ripple to="/login" active-class="neon-active-item">
          <q-item-section avatar>
            <q-icon name="login" />
          </q-item-section>
          <q-item-section>Login</q-item-section>
        </q-item>

        <q-item v-else clickable v-ripple @click="handleLogout">
          <q-item-section avatar>
            <q-icon name="logout" />
          </q-item-section>
          <q-item-section>Logout</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'

const leftDrawerOpen = ref(false)
const router = useRouter()
const $q = useQuasar()

// 1. Creamos una referencia reactiva para saber si el usuario está logueado.
//    La inicializamos comprobando si existe el token en localStorage.
const isLoggedIn = ref(!!localStorage.getItem('user_token'))

// 2. Función para manejar el Logout
const handleLogout = () => {
  // Limpiamos el localStorage
  localStorage.removeItem('user_token')
  localStorage.removeItem('user_data')

  // Limpiamos la cabecera de autorización de Axios
  delete api.defaults.headers.common['Authorization']

  // Actualizamos nuestro estado reactivo
  isLoggedIn.value = false

  // Mostramos una notificación
  $q.notify({
    color: 'info',
    message: 'Has cerrado la sesión.',
    position: 'top',
    icon: 'info',
  })

  // Redirigimos al usuario a la página de login
  router.push('/login')
}

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

// Opcional: Escuchar eventos de almacenamiento para sincronizar entre pestañas
// window.addEventListener('storage', (event) => {
//   if (event.key === 'user_token') {
//     isLoggedIn.value = !!event.newValue
//   }
// })
</script>

<style scoped>
/* Fondo base oscuro */
.bg-cyber {
  background-color: #05050a;
}

/* Bordes brillantes Neón */
.neon-bottom-border {
  border-bottom: 2px solid #00ffff;
  box-shadow: 0 4px 15px rgba(0, 255, 255, 0.3);
}

.neon-right-border {
  border-right: 2px solid #ff00ff;
  box-shadow: 4px 0 15px rgba(255, 0, 255, 0.2);
}

/* Textos e iconos brillantes */
.neon-text-cyan {
  color: #00ffff !important;
  text-shadow:
    0 0 5px #00ffff,
    0 0 10px #00ffff;
}

.neon-text-pink {
  color: #ff00ff !important;
  text-shadow:
    0 0 5px #ff00ff,
    0 0 10px #ff00ff;
}

/* Estilo para el ítem seleccionado en el menú lateral */
.neon-active-item {
  color: #ff00ff !important;
  background: rgba(255, 0, 255, 0.1);
  border-left: 4px solid #ff00ff;
  text-shadow: 0 0 5px rgba(255, 0, 255, 0.8);
}

/* Utilidad para separar letras y dar aspecto de cartel futurista */
.tracking-widest {
  letter-spacing: 0.15em;
}
</style>
