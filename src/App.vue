<script setup>
import { ref, onMounted } from "vue";
import PreLoader from "./components/PreLoader.vue";
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
import ParticleBg from "./components/ParticleBg.vue";

// State tema
const isDark = ref(false);

// Terapkan tema ke elemen HTML
const applyTheme = (dark) => {
  document.documentElement.classList.toggle("dark", dark);
};

// Membaca tema tersimpan
onMounted(() => {
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch {}

  if (savedTheme !== null) {
    isDark.value = savedTheme === "dark";
  } else {
    isDark.value = window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  applyTheme(isDark.value);
});

// Mengubah tema
const toggleTheme = () => {
  isDark.value = !isDark.value;

  applyTheme(isDark.value);

  try { localStorage.setItem("theme", isDark.value ? "dark" : "light"); } catch {}
};

</script>

<template>
  <PreLoader />
  <ParticleBg :is-dark="isDark"/>
  
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" class="wave-divider w-full -mt-15">
    <path d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,133.3C960,149,1056,203,1152,208C1248,213,1344,171,1392,149.3L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"/>
  </svg>

  <div class="min-h-screen w-full dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
    <div class="container mx-auto px-4">
      <Navbar :is-dark="isDark" @toggle-theme="toggleTheme" />
      <main>
        <RouterView />
      </main> 
    </div>
  </div>
  
  <svg class="wave-divider block w-full -mb-px" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
    <path d="M0,96L48,101.3C96,107,192,117,288,149.3C384,181,480,235,576,224C672,213,768,139,864,117.3C960,96,1056,128,1152,149.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
  </svg>
  
  <Footer class="px-6 md:px-16 lg:px-40 pb-10 dark:bg-slate-800  dark:text-slate-100 transition-colors duration-300"/>
  </template>
