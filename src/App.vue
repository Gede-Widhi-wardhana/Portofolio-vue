<script setup>
import { ref, onMounted } from 'vue'
import PreLoader from './components/PreLoader.vue'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

// State tema
const isDark = ref(false)

// Terapkan tema ke elemen HTML
const applyTheme = (dark) => {
  document.documentElement.classList.toggle('dark', dark)
}

// Membaca tema tersimpan
onMounted(() => {
  const savedTheme = localStorage.getItem('theme')

  if (savedTheme !== null) {
    isDark.value = savedTheme === 'dark'
  } else {
    isDark.value = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches
  }

  applyTheme(isDark.value)
})

// Mengubah tema
const toggleTheme = () => {
  isDark.value = !isDark.value

  applyTheme(isDark.value)

  localStorage.setItem(
    'theme',
    isDark.value ? 'dark' : 'light'
  )
}
</script>

<template>
    <PreLoader />
    <div
    class="min-h-screen w-full
    bg-[#8fa1eb] text-white
    dark:bg-slate-950 dark:text-slate-100
    transition-colors duration-300"
    >
    <div class="container mx-auto px-4">

    <Navbar
    :is-dark="isDark"
    @toggle-theme="toggleTheme"/>
    
    <main>
        <RouterView />
    </main>
    <Footer />
    </div>
    </div>
</template>
