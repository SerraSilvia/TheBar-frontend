<template>
  <q-layout view="hHh lpR fFf" class="bg-cyber text-white">
    <q-header class="bg-black neon-bottom-border">
      <q-toolbar>
        <q-btn dense flat round icon="menu" class="neon-text-cyan" @click="toggleLeftDrawer" />

        <q-toolbar-title class="neon-text-pink text-weight-bold tracking-widest flex items-center">
          <svg viewBox="0 0 24 24" class="neon-glass-svg neon-text-cyan q-mr-sm">
            <path
              d="M7.5 3L12 11.5L16.5 3H7.5M12 11.5V19M12 19H8M12 19H16M12 19V21M12 21H8M12 21H16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          NEON BAR
        </q-toolbar-title>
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

        <q-item clickable v-ripple to="/login" active-class="neon-active-item">
          <q-item-section avatar>
            <q-icon name="login" />
          </q-item-section>
          <q-item-section>Login</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="bg-black neon-top-border lt-md">
      <q-tabs
        align="justify"
        class="text-cyan"
        active-color="pink-13"
        indicator-color="transparent"
      >
        <q-route-tab to="/drinks" icon="local_bar" label="Còctels" />
        <q-route-tab to="/about" icon="info" label="Qui som" />
        <q-route-tab to="/login" icon="login" label="Login" />
      </q-tabs>
    </q-footer>
  </q-layout>
</template>

<script>
import { ref } from 'vue'

export default {
  setup() {
    const leftDrawerOpen = ref(false)

    return {
      leftDrawerOpen,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value
      },
    }
  },
}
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

.neon-top-border {
  border-top: 2px solid #00ffff;
  box-shadow: 0 -4px 15px rgba(0, 255, 255, 0.3);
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

/* Estilo específico para el icono SVG de la copa */
.neon-glass-svg {
  height: 28px; /* Un poco más grande para que destaque */
  width: 28px;
  /* El color se aplica con la clase neon-text-cyan, 
     pero para el SVG el brillo se aplica mejor con drop-shadow */
  filter: drop-shadow(0 0 4px #00ffff) drop-shadow(0 0 8px #00ffff);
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
