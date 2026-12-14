import { createRouter, createWebHistory } from 'vue-router'
import UserProfile from '../views/UserProfile.vue'
import FansList from '../views/FansList.vue'
import SecurityView from '../views/SecurityView.vue'
import ConceptsView from '../views/ConceptsView.vue'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/user/42' },
    { path: '/user/:id(\\d+)', component: UserProfile },
    { path: '/user/:id(\\d+)/fans', component: FansList, meta: { requiresAuth: true } },
    { path: '/security', component: SecurityView },
    { path: '/concepts', component: ConceptsView },
    { path: '/login', component: LoginView },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !localStorage.getItem('token')) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
})

export default router
