const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue'), meta: { requiresAuth: true } },
      {
        path: '/drinks',
        component: () => import('pages/DrinksPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/drink/create',
        component: () => import('pages/DrinkCreate.vue'),
        meta: { requiresAuth: true, requiresAdmin: true },
      },
      {
        path: '/drink/:id/edit',
        component: () => import('pages/DrinkUpDel.vue'),
        props: true,
        meta: { requiresAuth: true, requiresAdmin: true },
      },
      {
        path: '/drink/:id',
        component: () => import('pages/DrinkDetail.vue'),
        props: true,
        meta: { requiresAuth: true },
      },
      { path: '/about', component: () => import('pages/AboutPage.vue') },
      { path: '/login', component: () => import('pages/LoginPage.vue') },
      { path: '/register', component: () => import('pages/RegisterUser.vue') },
      { path: '/happy-hour', component: () => import('pages/HappyHour.vue') },
      { path: '/error', component: () => import('pages/ErrorNotFound.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
