// MainLayout.vue
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuth } from 'src/composables/useAuth' // <-- 1. IMPORTAR

const leftDrawerOpen = ref(false)
const router = useRouter()
const $q = useQuasar()

// 2. OBTENER ESTADO Y FUNCIONES GLOBALES
const { isLoggedIn, isAdmin, clearAuthState } = useAuth()

// 3. LA FUNCIÓN DE LOGOUT AHORA USA LA LÓGICA CENTRALIZADA
const handleLogout = () => {
  clearAuthState() // Limpia el estado global y el localStorage

  $q.notify({
    color: 'info',
    message: 'Has tancat la sessió.',
    position: 'top',
    icon: 'info',
  })
  router.push('/login')
}

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<template>
  <q-layout view="hHh lpR fFf" class="bg-cyber text-white">
    <!-- ... q-header ... -->
    <q-header class="bg-black neon-bottom-border">
      <q-toolbar>
        <q-btn dense flat round icon="menu" class="neon-text-cyan" @click="toggleLeftDrawer" />

        <q-toolbar-title class="neon-text-pink text-weight-bold tracking-widest flex items-center">
          The Bar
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
          <q-tooltip class="bg-primary">Tancar Sessió</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer show-if-above v-model="leftDrawerOpen" side="left" class="bg-black neon-right-border">
      <q-list padding class="text-cyan text-weight-medium">
        <q-item-label header class="neon-text-pink tracking-widest">LA BARRA</q-item-label>
        <q-item exact clickable v-ripple to="/" active-class="neon-active-item" class="q-mb-sm">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>Inici</q-item-section>
        </q-item>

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

        <q-item clickable v-ripple to="/happy-hour" active-class="neon-active-item">
          <q-item-section avatar>
            <q-icon name="schedule" />
          </q-item-section>
          <q-item-section>Happy Hour</q-item-section>
        </q-item>

        <q-separator dark class="q-my-md" />

        <!-- AÑADIDO: Enlace para crear cóctel, solo para admins -->
        <q-item
          v-if="isAdmin"
          clickable
          v-ripple
          to="/drink/create"
          active-class="neon-active-item"
        >
          <q-item-section avatar>
            <q-icon name="add_circle" />
          </q-item-section>
          <q-item-section>Afegir Còctel</q-item-section>
        </q-item>

        <q-item v-if="isAdmin" clickable v-ripple to="/drinks" active-class="neon-active-item">
          <q-item-section avatar>
            <q-icon name="edit_note" />
          </q-item-section>
          <q-item-section>Modificar / Eliminar</q-item-section>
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

<style scoped>
/* Fondo base oscuro */
.bg-cyber {
  background-color: #05050a;
}

/* Bordes brillantes Neón (Mantenemos el brillo en los bordes) */
.neon-bottom-border {
  border-bottom: 2px solid #00ffff;
  box-shadow: 0 4px 15px rgba(0, 255, 255, 0.3);
}

.neon-right-border {
  border-right: 2px solid #ff00ff;
  box-shadow: 4px 0 15px rgba(255, 0, 255, 0.2);
}

/* Textos e iconos nítidos (Se eliminó el text-shadow) */
.neon-text-cyan {
  color: #99ffff !important;
  text-shadow:
    0 0 2px #000,
    0 0 5px #00ffff,
    0 0 10px #00ffff;
}

.neon-text-pink {
  color: #ff99ff !important;
  text-shadow:
    0 0 2px #000,
    0 0 5px #ff00ff,
    0 0 10px #ff00ff;
}

/* Estilo para el ítem seleccionado en el menú lateral */
.neon-active-item {
  color: #ff00ff !important;
  background: rgba(255, 0, 255, 0.1);
  border-left: 4px solid #ff00ff;
}

/* Utilidad para separar letras y dar aspecto de cartel futurista */
.tracking-widest {
  letter-spacing: 0.15em;
}
</style>
