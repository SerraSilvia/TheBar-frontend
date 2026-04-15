<template>
  <q-page class="page-container">
    <div class="hero-overlay"></div>
    <!-- Capa de superposición añadida -->
    <div class="content-wrapper">
      <h1 class="title text-uppercase tracking-widest">
        Happy <span class="neon-text-pink">Hour</span>
      </h1>

      <p class="subtitle text-weight-light">
        Cada dia de 18:00 a 20:00, la nostra barra s'il·lumina amb ofertes que no et pots perdre.
        Gaudeix dels teus còctels favorits a un preu especial.
      </p>

      <div class="offers-grid">
        <!-- Oferta 1 -->
        <div class="offer-card">
          <h2 class="offer-title neon-text-cyan">Mojito Cubà</h2>
          <p class="offer-price">
            <span class="original-price">8.50€</span>
            <span class="arrow">→</span>
            6.00€
          </p>
          <p class="offer-description">La frescor de sempre, ara a un preu irresistible.</p>
        </div>

        <!-- Oferta 2 -->
        <div class="offer-card">
          <h2 class="offer-title neon-text-cyan">Margarita</h2>
          <p class="offer-price">
            <span class="original-price">9.00€</span>
            <span class="arrow">→</span>
            6.50€
          </p>
          <p class="offer-description">El clàssic mexicà per celebrar el final del dia.</p>
        </div>

        <!-- Oferta 3 -->
        <div class="offer-card">
          <h2 class="offer-title neon-text-cyan">San Francisco</h2>
          <p class="offer-price">
            <span class="original-price">7.00€</span>
            <span class="arrow">→</span>
            5.00€
          </p>
          <p class="offer-description">L'opció sense alcohol més afruitada i refrescant.</p>
        </div>
      </div>

      <q-btn
        to="/drinks"
        class="neon-btn-cyan tracking-widest q-mt-xl"
        label="Veure tota la carta"
        size="md"
        unelevated
        icon-right="local_bar"
      />
    </div>
  </q-page>
</template>

<style scoped>
.page-container {
  /* Ocupa todo el alto disponible menos la barra de navegación superior */
  min-height: calc(100vh - 50px);
  width: 100%;
  padding: 40px 20px;

  /* --- Imagen de Fondo --- */
  background-image: url('https://wallpapers.com/images/hd/store-front-neon-sign-dark-purple-iphone-o29k77kevazgtwjd.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed; /* El fondo se queda fijo al hacer scroll */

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

.content-wrapper {
  max-width: 900px;
  width: 100%;
  z-index: 2; /* Asegura que el contenido esté sobre la capa de superposición */
  text-align: center;
}

.title {
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.8);
}

.subtitle {
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  margin: 1rem 0 3rem 0;
  color: #e0e0e0;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.offers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.offer-card {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid #ff00ff;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(255, 0, 255, 0.2);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.offer-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 30px rgba(255, 0, 255, 0.4);
}

.offer-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
}

.offer-price {
  font-size: 1.75rem;
  font-weight: bold;
  color: #00ffff;
  margin: 0.5rem 0;
}

.original-price {
  font-size: 1rem;
  color: #aaa;
  text-decoration: line-through;
  margin-right: 0.5rem;
}

.arrow {
  color: #ff00ff;
  margin: 0 0.5rem;
}

.offer-description {
  font-size: 0.9rem;
  color: #ccc;
}

/* Reutilización de clases de neón */
.tracking-widest {
  letter-spacing: 0.15em;
}

.neon-text-pink {
  color: #ff99ff !important;
  text-shadow: 0 0 15px rgba(255, 0, 255, 0.7);
}

.neon-text-cyan {
  color: #99ffff !important;
  text-shadow: 0 0 15px rgba(0, 255, 255, 0.5);
}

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
