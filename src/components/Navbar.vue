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
  active.value = window.scrollY > 50
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 pointer-events-none">
    <nav
      class="navbar pointer-events-auto mx-auto flex flex-wrap md:flex-nowrap items-center justify-between gap-y-2
      border backdrop-blur-md
      transition-[max-width,margin,padding,border-radius,background-color,border-color,box-shadow]
      duration-500 ease-out -mt-10"
      :class="active
        ? 'max-w-3xl mt-3 px-5 py-2 rounded-[2rem] shadow-xl bg-[#8fa1eb] dark:bg-slate-800 border-white/20'
        : 'max-w-full mt-0 px-0 py-2 rounded-none bg-[#8fa1eb] dark:bg-slate-800 border-transparent -mr-10 pr-10 -ml-0 pl-5'"
    >
      <!-- Logo -->
      <div class="logo">
        <h1
          class="font-bold transition-[font-size] duration-500"
          :class="active ? 'text-base' : 'text-2xl md:text-2xl ml-5'"
        >
          Portofolio
        </h1>
      </div>

      <!-- Menu: di kanan pada laptop, di baris kedua pada HP -->
      <ul
        class="order-last md:order-0 w-full md:w-auto md:ml-auto md:mr-4
        flex items-center justify-center text-xl md:text-xl
        transition-[gap] duration-500"
        :class="active ? 'gap-4 md:gap-7' : 'gap-5 md:gap-10'"
      >
        <li class="text-base font-bold rounded-lg p-2 hover:bg-indigo-300 dark:hover:bg-slate-700 hover:text-fuchsia-500" :class="active ? 'text-base' : 'text-xl'"><RouterLink to="/#beranda">Beranda</RouterLink></li>
        <li class="text-base font-bold rounded-lg p-2 hover:bg-indigo-300 dark:hover:bg-slate-700 hover:text-fuchsia-500" :class="active ? 'text-base' : 'text-xl'"><RouterLink to="/#tentang">Tentang</RouterLink></li>
        <li class="text-base font-bold rounded-lg p-2 hover:bg-indigo-300 dark:hover:bg-slate-700 hover:text-fuchsia-500" :class="active ? 'text-base' : 'text-xl'"><RouterLink to="/#proyek">Project</RouterLink></li>
        <li class="text-base font-bold rounded-lg p-2 hover:bg-indigo-300 dark:hover:bg-slate-700 hover:text-fuchsia-500" :class="active ? 'text-base' : 'text-xl'"><RouterLink to="/#kontak">Contact</RouterLink></li>
      </ul>

      <!-- Tombol Dark / Light Mode -->
      <button
        @click="emit('toggle-theme')"
        aria-label="Ganti tema"
        class="w-10 h-10 shrink-0 rounded-full flex items-center justify-center
        bg-white text-slate-800 dark:bg-slate-800 dark:text-yellow-400 transition-all"
      >
        <i :class="props.isDark ? 'ri-sun-line' : 'ri-moon-line'" class="text-xl"></i>
      </button>
    </nav>
  </header>
</template>