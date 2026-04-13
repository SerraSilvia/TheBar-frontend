<template>
  <q-page class="home-container">
    <img
      alt="main-img"
      src="~assets/quasar-logo-vertical.svg"
      style="width: 200px; height: 200px"
    />
    <p>
      Un bar dedicat exclusivament a la coctelería no és només un lloc per beure, és un laboratori
      de sabors i un refugi pels sentits.
    </p>
  </q-page>
</template>

<script setup>
//
</script>

<style scoped>
.home-container {
  height: calc(100vh - 60px); /* Ocupa todo el alto menos la NavBar (ajusta 60px según tu NavBar) */
  width: 100%;

  /* --- 👇 CAMBIA AQUÍ LA IMAGEN DE FONDO 👇 --- */
  background-image: url('https://img.freepik.com/foto-gratis/coctel-decoracion-generativa-lima-limon-fresa-ai_188544-12376.jpg?semt=ais_rp_progressive&w=740&q=80');
  /* --- 👆 CAMBIA AQUÍ LA IMAGEN DE FONDO 👆 --- */

  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  text-align: center;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6); /* Oscurece la imagen (0.6 = 60%) */
  z-index: 1;
}

.hero-content {
  z-index: 2; /* Asegura que el texto esté sobre la capa oscura */
  max-width: 700px;
  padding: 0 20px;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
  line-height: 1.2;
}

.hero-title span {
  color: #ff00ff; /* Color magenta de tu ejemplo anterior */
  text-shadow: 0 0 10px rgba(255, 0, 255, 0.5);
}

.hero-subtitle {
  font-size: 1.2rem;
  margin: 1.5rem 0 2.5rem 0;
  color: #e0e0e0;
}

.cta-button {
  background: #ff00ff; /* Magenta */
  color: white;
  padding: 12px 30px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: bold;
  text-transform: uppercase;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 0, 255, 0.3);
}

.cta-button:hover {
  background: #00f2ff; /* Cyan al pasar el ratón */
  color: #0b0e14;
  box-shadow: 0 4px 15px rgba(0, 242, 255, 0.4);
}
</style>
