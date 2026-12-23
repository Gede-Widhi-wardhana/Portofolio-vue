
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  isDark: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggle-theme'])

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

    <!-- Logo -->
    <div class="logo">
      <h1 class="text-2xl md:text-3xl font-bold">
        Portofolio
      </h1>
    </div>

    <!-- Menu dan tombol tema -->
    <div class="flex items-center gap-4">

      <ul
        class="menu flex items-center sm:gap-10 gap-4
        md:static fixed left-1/2 -translate-x-1/2
        md:translate-x-0 md:opacity-100
        bg-white/30 dark:bg-slate-800/90
        backdrop-blur-md p-4
        rounded-br-2xl rounded-bl-2xl
        md:bg-transparent md:dark:bg-transparent
        transition-all z-40"
        :class="active ? 'top-0 opacity-100' : '-top-10 opacity-0'"
      >
        <li>
          <RouterLink to="/#beranda">Beranda</RouterLink>
        </li>

        <li>
          <RouterLink to="/#tentang">Tentang</RouterLink>
        </li>

        <li>
          <RouterLink to="/#proyek">Project</RouterLink>
        </li>

        <li>
          <RouterLink to="/#kontak">Contact</RouterLink>
        </li>
      </ul>

      <!-- Tombol Dark / Light Mode -->
      <button
      @click="emit('toggle-theme')"
      class="w-10 h-10 rounded-full
      flex items-center justify-center
      bg-white text-slate-800
      dark:bg-slate-800 dark:text-yellow-400
      transition-all"
      >
      <i
        :class="props.isDark
          ? 'ri-sun-line'
          : 'ri-moon-line'"
        class="text-xl"
      ></i>
    </button>

    </div>
  </nav>
</template>
