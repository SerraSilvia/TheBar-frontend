const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: '/drinks', component: () => import('pages/DrinksPage.vue') },
      { path: '/drink/:id', component: () => import('pages/DrinkDetail.vue'), props: true },
      { path: '/about', component: () => import('pages/AboutPage.vue') },
      { path: '/login', component: () => import('pages/LoginPage.vue') },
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
