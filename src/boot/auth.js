import { boot } from 'quasar/wrappers'

export default boot(({ router }) => {
  router.beforeEach((to, from, next) => {
    // 1. Comprueba si la ruta a la que se intenta acceder requiere autenticación.
    const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)

    // 2. Comprueba si el usuario está autenticado (si existe el token).
    const isAuthenticated = localStorage.getItem('user_token')

    // 3. Lógica de redirección
    if (requiresAuth && !isAuthenticated) {
      // Si la ruta requiere autenticación y el usuario no está logueado,
      // redirige a la página de login.
      next('/login')
    } else {
      // En cualquier otro caso (la ruta no requiere autenticación, o el usuario sí está logueado),
      // permite que la navegación continúe.
      next()
    }
  })
})
