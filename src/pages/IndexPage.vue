<!-- filepath: IndexPage.vue -->
<template>
  <q-page class="hero-container">
    <!-- Capa oscura sobre la imagen para mejorar la legibilidad del texto -->
    <div class="hero-overlay"></div>

    <!-- Contenido centrado -->
    <div class="hero-content text-center">
      <h1 class="hero-title">Neon <span>Bar</span></h1>

      <p class="hero-subtitle">
        Un bar dedicat exclusivament a la cocteleria no és només un lloc per beure, és un laboratori
        de sabors i un refugi pels sentits.
      </p>

      <q-btn
        to="/drinks"
        class="cta-button"
        label="Ver Cócteles"
        size="lg"
        unelevated
        icon-right="local_bar"
      />
    </div>
  </q-page>
</template>

<script setup>
// No se necesita lógica de script para esta página estática
</script>

<style scoped>
.hero-container {
  /* Ocupa todo el alto disponible menos la barra de navegación superior */
  height: calc(100vh - 50px); /* Ajusta 50px a la altura real de tu NavBar */
  width: 100%;
  padding: 20px;

  /* --- Imagen de Fondo --- */
  background-image: url('https://img.freepik.com/foto-gratis/coctel-decoracion-generativa-lima-limon-fresa-ai_188544-12376.jpg?semt=ais_rp_progressive&w=740&q=80');
  background-size: cover;
  background-position: center;

  /* --- Contenedor y Posicionamiento --- */
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
}

.hero-overlay {
  /* Capa oscura semitransparente */
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(18, 18, 18, 0.7); /* Usa el color $dark-page con opacidad */
  backdrop-filter: blur(2px); /* Opcional: añade un ligero desenfoque al fondo */
  z-index: 1;
}

.hero-content {
  /* Asegura que el texto esté sobre la capa oscura */
  z-index: 2;
  max-width: 800px;
}

.hero-title {
  font-size: clamp(2.5rem, 8vw, 4.5rem); /* Tamaño de fuente adaptable */
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  line-height: 1.1;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.5);
}

.hero-title span {
  /* Usa el color primario de Quasar */
  color: #1976d2;
}

.hero-subtitle {
  font-size: clamp(1rem, 3vw, 1.25rem); /* Tamaño de fuente adaptable */
  margin: 1.5rem 0 2.5rem 0;
  color: #e0e0e0;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.cta-button {
  background: #1976d2; /* Color primario */
  color: white;
  font-weight: bold;
  border-radius: 8px;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.cta-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(25, 118, 210, 0.3);
}
</style>
