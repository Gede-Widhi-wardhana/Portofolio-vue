import { createRouter, createWebHistory } from 'vue-router'
import Home from './components/Home.vue';
import DetailProyek from './components/DetailProject.vue'
import { listProyek } from './data/portofolio.js'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/proyek/:slug', component: DetailProyek },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0, behavior: 'instant' }
  },
})

router.afterEach((to) => {
  const proyek = listProyek.find((p) => p.slug === to.params.slug)
  const nama = 'Gede Widhi Wardhana'
  document.title = proyek ? `${proyek.nama} - ${nama}` : `Portofolio - ${nama}`
})

export default router