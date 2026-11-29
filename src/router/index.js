import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    { path: '/', redirect: '/devices' },
    { path: '/login', component: () => import('../views/LoginView.vue') },
    { path: '/devices', component: () => import('../views/DeviceView.vue') }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to) => {
    const token = localStorage.getItem('token')
    if (to.path !== '/login' && !token) {
        return '/login'
    }
    if (to.path === '/login' && token) {
        return '/devices'
    }
})

export default router
