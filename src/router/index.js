import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },

  {
    path: '/crear-estudiante',
    name: 'crear-estudiante',
    component: () => import(/* webpackChunkName: "crear-estudiante" */ '../views/CrearEstudianteView.vue')
  },
  {
    path: '/consultar-estudiantes',
    name: 'consultar-estudiantes',
    component: () => import(/* webpackChunkName: "consultar-estudiantes" */ '../views/ConsultarEstudiantesView.vue')
  }

]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
