import { boot } from 'quasar/wrappers'
import axios from 'axios'

// ATENCIÓ: Posa aquí la URL on corre el teu Nuxt
// Si és l'emulador d'Android, recorda fer servir http://10.0.2.2:3000
const api = axios.create({ baseURL: 'http://localhost:3000' })

export default boot(({ app }) => {
  // Això permet fer servir this.$api dins dels components (opcional)
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
})

export { api }
