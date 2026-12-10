import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [{ path: '', component: () => import('pages/MapPage.vue') }],
  },
  // Toute autre adresse renvoie vers la carte.
  { path: '/:catchAll(.*)*', redirect: '/' },
];

export default routes;
