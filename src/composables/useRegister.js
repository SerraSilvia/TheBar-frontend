import { ref } from 'vue'
import { api } from 'boot/axios'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'

export function useRegister() {
  const $q = useQuasar()
  const router = useRouter()
  const loading = ref(false)

  const handleRegister = async (formData) => {
    loading.value = true
    try {
      // El backend espera 'name', 'email' y 'password'
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      }
      await api.post('/api/auth/register', payload)

      $q.notify({
        color: 'positive',
        position: 'top',
        message: 'Compte creat correctament! Redirigint al login...',
        icon: 'check_circle',
      })

      // Redirigir al login después de un breve retraso
      setTimeout(() => {
        router.push('/login')
      }, 1500)
    } catch (error) {
      const errorMessage =
        error.response?.data?.statusMessage || 'Error en el registre. Intenta-ho de nou.'
      $q.notify({
        color: 'negative',
        position: 'top',
        message: errorMessage,
        icon: 'report_problem',
      })
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    handleRegister,
  }
}
