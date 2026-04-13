// src/composables/useDrinkDetail.js
import { ref } from 'vue'
import { api } from 'boot/axios'
import { useRouter } from 'vue-router'

export function useDrinkDetail() {
  const router = useRouter()
  const drink = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchDrink = async (drinkId) => {
    loading.value = true
    error.value = null
    drink.value = null

    try {
      const response = await api.get(`/api/products/${drinkId}`)
      drink.value = response.data
    } catch (err) {
      console.error(`Error fetching drink with ID ${drinkId}:`, err)
      error.value = 'No se pudo cargar la información del cóctel.'

      // Si el error es un 404 (No encontrado), redirigimos al usuario
      if (err.response && err.response.status === 404) {
        error.value = 'Este cóctel no existe.'
        // Esperamos un momento para que el usuario pueda leer el mensaje (opcional)
        setTimeout(() => {
          router.push('/drinks')
        }, 2500)
      }
    } finally {
      loading.value = false
    }
  }

  return {
    drink,
    loading,
    error,
    fetchDrink,
  }
}
