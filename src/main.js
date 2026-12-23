import { createApp } from 'vue'
import AOS from 'aos'

import 'aos/dist/aos.css'
import 'animate.css'
import 'remixicon/fonts/remixicon.css'
import './style.css'
import App from './App.vue'
import router from './router.js'

createApp(App).use(router).mount('#app')

AOS.init({
  duration: 1000,
  once: true,
})