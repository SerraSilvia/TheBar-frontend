// src/composables/useLogin.js
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { api } from 'boot/axios'
import { loginSchema } from 'src/utils/validationSchemas'

// La función ya no necesita recibir '$q'
export function useLogin() {
  const router = useRouter()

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

      const token = response.data.token
      const user = response.data.user

      localStorage.setItem('user_token', token)
      localStorage.setItem('user_data', JSON.stringify(user))

      api.defaults.headers.common['Authorization'] = `Bearer ${token}`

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
