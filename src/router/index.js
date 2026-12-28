import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import Login from '../views/Auth/login.vue'
import Register from '../views/Auth/Register.vue'
import Logout from '../views/Auth/logout.vue'
import Dashboard from '../views/Dashborad.vue'
import Profile from '@/views/Profile.vue'
import EditProfile from '@/views/EditProfile.vue'
import NotFound from '@/views/NotFound.vue'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/login',
    component: Login,
    meta: { requireAuth: false },
  },
  {
    path: '/',
    component: HomeView,
    meta: { requireAuth: false },
  },
  {
    path: '/register',
    component: Register,
    meta: { requireAuth: false },
  },
  {
    path: '/dashboard',
    component: Dashboard,
    meta: { requireAuth: true },
    children: [
      {
        path: 'user',
        component: () => import('@/views/AdminUser.vue'),
        meta: { requireAuth: true, role: 'admin' },
      },
      {
        path: 'home',
        component: () => import('@/views/Lots.vue'),
        meta: { requireAuth: true, role: 'admin' },
      },
    ],
  },
  {
    path: '/logout',
    component: Logout,
    meta: { requireAuth: true },
  },
  {
    path: '/profile',
    component: Profile,
    meta: { requireAuth: true },
  },
  {
    path: '/edit-profile',
    component: EditProfile,
    meta: { requireAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()
  if (auth.isLoggedIn && !auth.user) await auth.fetchUser()
  if (to.meta.requireAuth) {
    if (!auth.isLoggedIn) {
      return next('/login')
    }
    if (to.meta.role && to.meta.role !== auth.user?.role) {
      return next('/unauthorized')
    }
    return next()
  }
  if (
    !to.meta.requireAuth &&
    auth.isLoggedIn &&
    (to.path === '/login' || to.path === '/register')
  ) {
    return next('/dashboard')
  }
  next()
})

export default router
