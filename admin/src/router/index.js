import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Login from '../views/Login.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    },
  ]
})
// router.beforeEach((to, from, next) => {
//   let role = localStorage.getItem("role");
//   if (to.name === 'admin' && role !== 'admin') next({ name: 'loginAdmin' })
//   if ((to.name === 'login' || to.name === 'signup') && role !== null) next({ name: 'home' })
//   if (to.name === 'profile' && role  !== 'user') next({ name: 'login' })
//   if (to.name === 'shopCard' && role !== 'user') next({ name: 'home' })
//   if (to.name === 'shopDash' && role !== 'shop') next({ name: 'signup' })
//   if (to.name === 'shopCard' && role === null) next({ name: 'login' })
//   next()
// })


export default router
