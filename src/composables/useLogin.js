// src/composables/useLogin.js
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { api } from 'boot/axios'
import { loginSchema } from 'src/utils/validationSchemas'
import { useAuth } from './useAuth'

// La función ya no necesita recibir '$q'
export function useLogin() {
  const router = useRouter()
  const { setAuthState } = useAuth()

  const formData = reactive({
    email: '',
    password: '',
  })

  const errors = reactive({
    email: '',
    password: '',
  })

  const isLoading = ref(false)
  const showPassword = ref(false)

  const clearErrors = () => {
    errors.email = ''
    errors.password = ''
  }

  const validateForm = () => {
    clearErrors()
    const result = loginSchema.safeParse(formData)

    if (!result.success) {
      result.error.issues.forEach((error) => {
        errors[error.path[0]] = error.message
      })
      return false
    }
    return true
  }

  const handleInputChange = (field) => {
    errors[field] = ''
  }

  const handleLogin = async () => {
    if (!validateForm()) {
      // Devuelve un objeto indicando que la validación falló
      return { success: false, message: 'Por favor, corrige los errores del formulario.' }
    }

    isLoading.value = true

    try {
      const response = await api.post('/api/auth/login', {
        email: formData.email,
        password: formData.password,
      })

      const { user, token } = response.data

      // Usamos la función centralizada para actualizar el estado global
      setAuthState(token, user)

      // Redirige a la página principal
      router.push('/')

      // Devuelve un objeto de éxito con los datos del usuario
      return { success: true, user }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al iniciar sesión'
      // Devuelve un objeto de error con el mensaje
      return { success: false, message: errorMessage }
    } finally {
      isLoading.value = false
    }
  }

  const resetForm = () => {
    formData.email = ''
    formData.password = ''
    clearErrors()
    showPassword.value = false
  }

  return {
    formData,
    errors,
    isLoading,
    showPassword,
    handleLogin,
    validateForm,
    handleInputChange,
    resetForm,
  }
}
