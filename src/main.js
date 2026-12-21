import { createApp } from 'vue'

import App from './App.vue'
import './style.css'


import AOS from 'aos'
import 'aos/dist/aos.css'
import 'animate.css'
import 'remixicon/fonts/remixicon.css'

AOS.init({
  duration: 1000,
  once: true,
})

createApp(App).mount('#app')