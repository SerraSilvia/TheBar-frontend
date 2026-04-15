import { boot } from 'quasar/wrappers'
import { useAuth } from 'src/composables/useAuth'

export default boot(({ router }) => {
  // Obtenemos el estado y las funciones que necesitamos
  const { isLoggedIn, isAdmin } = useAuth() // Ya no necesitamos initializeAuth

  // El guardián de navegación permanece igual
  router.beforeEach((to, from, next) => {
    const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
    const requiresAdmin = to.matched.some((record) => record.meta.requiresAdmin)

    if (requiresAuth && !isLoggedIn.value) {
      next('/login')
    } else if (requiresAdmin && !isAdmin.value) {
      next('/error')
    } else {
      next()
    }
  })
})
