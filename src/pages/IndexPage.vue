<template>
  <q-page class="hero-container">
    <div class="hero-overlay"></div>

    <div class="hero-content text-center">
      <h1 class="hero-title text-uppercase tracking-widest">
        The <span class="neon-text-pink">Bar</span>
      </h1>

      <p class="hero-subtitle text-weight-light">
        Un bar dedicat exclusivament a la cocteleria no és només un lloc per beure, és un laboratori
        de sabors i un refugi pels sentits.
      </p>

      <q-btn
        to="/drinks"
        class="neon-btn-cyan tracking-widest"
        label="Veure Còctels"
        size="lg"
        unelevated
        icon-right="local_bar"
      />
    </div>
  </q-page>
</template>

<style scoped>
.hero-container {
  /* Ocupa todo el alto disponible menos la barra de navegación superior */
  height: calc(100vh - 50px);
  width: 100%;
  padding: 20px;

  /* --- Imagen de Fondo --- */
  background-image: url('https://img.freepik.com/fotos-premium/vaso-martini-aceituna-mostrador-barra-bar-debilmente-iluminado_204719-126759.jpg?semt=ais_hybrid&w=740&q=80');
  background-size: cover;
  background-position: center;

  /* --- Contenedor y Posicionamiento --- */
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  overflow: hidden;
}

.hero-overlay {
  /* Capa oscura semitransparente con un toque del degradado de la app */
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    circle at center,
    rgba(255, 0, 255, 0.1) 0%,
    rgba(5, 5, 10, 0.85) 100%
  );
  backdrop-filter: blur(2px); /* Desenfoca un poco más el fondo para resaltar el texto */
  z-index: 1;
}

.hero-content {
  /* Asegura que el texto esté sobre la capa oscura */
  z-index: 2;
  max-width: 800px;
}

/* Título principal */
.hero-title {
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.8);
}

/* Espaciado de letras futurista */
.tracking-widest {
  letter-spacing: 0.15em;
}

/* Color Neón Rosa para la palabra "Bar" */
.neon-text-pink {
  color: #ff99ff !important;
  text-shadow: 0 0 15px rgba(255, 0, 255, 0.7);
}

/* Subtítulo */
.hero-subtitle {
  font-size: clamp(1.1rem, 3vw, 1.4rem);
  margin: 1.5rem 0 3rem 0;
  color: #e0e0e0;
  max-width: 650px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  text-shadow: 1px 1px 5px rgba(0, 0, 0, 0.8);
}

/* Botón Neón Cian */
.neon-btn-cyan {
  background: transparent !important;
  color: #00ffff !important;
  border: 2px solid #00ffff;
  border-radius: 8px;
  font-weight: bold;
  padding: 10px 30px;
  transition: all 0.3s ease;
}

.neon-btn-cyan:hover {
  background: rgba(0, 255, 255, 0.1) !important;
  box-shadow:
    0 0 20px rgba(0, 255, 255, 0.4),
    inset 0 0 10px rgba(0, 255, 255, 0.2);
  transform: translateY(-3px);
}
</style>
