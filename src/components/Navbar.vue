
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const active = ref(false)

const handleScroll = () => {
  active.value = window.scrollY > 150
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav class="navbar py-7 flex justify-between items-center">
    <div class="logo">
      <h1 class="text-3xl font-bold bg-white text-black p-1 md:bg-transparent md:text-white">
        Portofolio
      </h1>
    </div>

    <ul
      class="menu flex items-center sm:gap-10 gap-4
      md:static fixed left-1/2 -translate-x-1/2
      md:translate-x-0 md:opacity-100
      bg-white/30 backdrop-blur-md p-4
      rounded-br-2xl rounded-bl-2xl
      md:bg-transparent transition-all z-40"
      :class="active ? 'top-0 opacity-100' : '-top-10 opacity-0'"
    >
      <li>
        <a href="#beranda">Beranda</a>
      </li>

      <li>
        <a href="#tentang">Tentang</a>
      </li>

      <li>
        <a href="#proyek">Project</a>
      </li>

      <li>
        <a href="#kontak">Contact</a>
      </li>
    </ul>
  </nav>
</template>
