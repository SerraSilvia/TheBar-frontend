// src/composables/useDrinks.js
import { ref } from 'vue'
import { api } from 'boot/axios'

export function useDrinks() {
  // Estado reactivo para almacenar las bebidas, el estado de carga y los errores
  const drinks = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Función para obtener las bebidas desde la API
  const fetchDrinks = async () => {
    loading.value = true
    error.value = null
    try {
      // Hacemos la petición a la API que ya tienes creada
      const response = await api.get('/api/products')
      drinks.value = response.data
    } catch (err) {
      console.error('Error fetching drinks:', err)
      error.value = 'No se pudieron cargar las bebidas. Inténtalo de nuevo más tarde.'
    } finally {
      loading.value = false
    }
  }

  // Exponemos el estado y la función para que puedan ser usados en los componentes
  return {
    drinks,
    loading,
    error,
    fetchDrinks,
  }
}
