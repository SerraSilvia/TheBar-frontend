<template>
  <q-page class="about-page" padding>
    <div class="overlay"></div>

    <q-card class="my-card about-card">
      <q-card-section class="content-section">
        <h1 class="title">The <span>Bar</span></h1>

        <div class="image-container">
          <img
            src="https://okdiario.com/coolthelifestyle/img/2022/10/05/paradiso-barcelona.jpg"
            class="about-img"
          />
        </div>

        <h4 class="subtitle">On el cristall es troba amb l'art</h4>
        <p class="description">
          No som un bar convencional. Som el refugi d'aquells que busquen la barreja perfecta. En el
          nostre espai, la cocteleria es despull de tot allò innecessari per centrar-se en
          l'essencial: ingredients de primera, tècniques precises i una presentació impecable. Aquí,
          cada glop explica una història i cada brindis és un ritual.
        </p>

        <div class="location-box">
          <h5>On ens pots trobar?</h5>
          <p class="address">Avda. Aiguablava, 121 <span>Barcelona</span></p>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<style scoped>
/* Contenedor principal con fondo oscuro profundo */
.about-page {
  background: #0b0e14;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

/* Tarjeta estilo "Glassmorphism" */
.about-card {
  background: rgba(255, 255, 255, 0.03) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  max-width: 800px;
  width: 100%;
  border-radius: 15px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  z-index: 2;
}

.content-section {
  padding: 40px !important;
  text-align: center;
}

/* Título siguiendo tu estilo de la Home */
.title {
  font-size: 3rem;
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 20px;
  letter-spacing: 4px;
}

.title span {
  color: #ff00ff;
  text-shadow: 0 0 15px rgba(255, 0, 255, 0.6);
}

/* Imagen con efecto de marco de neón */
.image-container {
  margin: 30px 0;
  position: relative;
  display: inline-block;
  width: 100%;
}

.about-img {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 242, 255, 0.2);
  border: 1px solid rgba(0, 242, 255, 0.3);
}

/* Subtítulos y textos */
.subtitle {
  color: #00f2ff; /* Cyan para contrastar con el magenta */
  font-weight: 600;
  margin-top: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #e0e0e0;
  margin: 20px 0;
  font-weight: 300;
}

/* Caja de ubicación */
.location-box {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.location-box h5 {
  margin-bottom: 10px;
  font-size: 1.2rem;
  color: #ff00ff;
}

.address {
  font-style: italic;
  color: #00f2ff;
}

.address span {
  font-weight: bold;
  text-transform: uppercase;
}

/* Overlay sutil para dar profundidad */
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(255, 0, 255, 0.05) 0%, transparent 70%);
  z-index: 1;
}
</style>
