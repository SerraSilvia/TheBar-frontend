// src/composables/useDrinkCreate.js
import { ref } from 'vue'
import { api } from 'boot/axios'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { drinkSchema } from 'src/utils/validationSchemas'

export function useDrinkCreate() {
  const router = useRouter()
  const $q = useQuasar()
  const loading = ref(false)

  const handleCreateDrink = async (formData) => {
    loading.value = true

    // 1. Validar con Zod
    const result = drinkSchema.safeParse(formData)

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        $q.notify({
          color: 'negative',
          message: issue.message,
          position: 'top',
          icon: 'warning',
        })
      })
      loading.value = false
      return
    }

    // 2. Enviar a la API
    try {
      // El interceptor de axios se encarga de añadir el token
      await api.post('/api/products', result.data)

      $q.notify({
        color: 'positive',
        message: '¡Cóctel creado con éxito!',
        position: 'top',
        icon: 'check_circle',
      })

      // 3. Redirigir a la lista de bebidas
      router.push('/drinks')
    } catch (err) {
      console.error('Error creating drink:', err)
      $q.notify({
        color: 'negative',
        message: err.response?.data?.message || 'Error al crear el cóctel.',
        position: 'top',
        icon: 'error',
      })
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    handleCreateDrink,
  }
}
