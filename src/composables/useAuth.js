import { ref, computed } from 'vue'
import { api } from 'boot/axios'

// --- Estado Reactivo Global ---
const isLoggedIn = ref(!!localStorage.getItem('user_token'))
const userData = ref(JSON.parse(localStorage.getItem('user_data') || 'null'))

// --- Composable ---
export function useAuth() {
  // Propiedad computada para saber si es admin
  const isAdmin = computed(() => userData.value && userData.value.isAdmin === true)

  // Función para actualizar el estado al hacer login
  const setAuthState = (token, user) => {
    localStorage.setItem('user_token', token)
    localStorage.setItem('user_data', JSON.stringify(user))
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    isLoggedIn.value = true
    userData.value = user
  }

  // Función para limpiar el estado al hacer logout
  const clearAuthState = () => {
    localStorage.removeItem('user_token')
    localStorage.removeItem('user_data')
    delete api.defaults.headers.common['Authorization']
    isLoggedIn.value = false
    userData.value = null
  }

  // Exponemos el estado y las funciones
  return {
    isLoggedIn,
    isAdmin,
    setAuthState,
    clearAuthState,
  }
}
