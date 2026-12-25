<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  isDark: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggle-theme'])

const active = ref(false)
const terbuka = ref(false) // menu di HP
const route = useRoute()

const menu = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'proyek', label: 'Project' },
  { id: 'kontak', label: 'Kontak' },
]

// Router tidak menggulir lagi jika URL sudah sama, jadi digulir manual
const klikMenu = (id) => {
  terbuka.value = false
  if (route.path === '/' && route.hash === `#${id}`) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}

watch(() => route.fullPath, () => (terbuka.value = false))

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
  <header class="fixed inset-x-0 top-0 z-40 pointer-events-none" @keydown.esc="terbuka = false">
    <nav
      class="pointer-events-auto mx-auto flex flex-wrap items-center justify-between gap-y-2
      border backdrop-blur-md bg-[#8fa1eb] dark:bg-slate-800 transition-all duration-500 ease-out"
      :class="active
        ? 'max-w-[min(48rem,calc(100%-1rem))] mt-3 px-5 py-2 rounded-3xl shadow-xl border-white/20'
        : 'max-w-full mt-0 px-5 md:px-10 py-2 rounded-none border-transparent'"
    >
      <p class="font-bold mr-auto" :class="active ? 'text-base' : 'text-2xl'">Portofolio</p>

      <ul
        id="menu-utama"
        class="order-last md:order-0 w-full md:w-auto md:mr-4 md:flex md:flex-row md:items-center md:gap-4"
        :class="terbuka ? 'flex flex-col' : 'hidden'"
      >
        <li v-for="item in menu" :key="item.id">
          <RouterLink
            :to="`/#${item.id}`"
            class="block font-bold rounded-lg p-2 hover:bg-indigo-300 dark:hover:bg-slate-700 hover:text-fuchsia-800 dark:hover:text-fuchsia-400"
            :class="active ? 'text-base' : 'text-base md:text-xl'"
            @click="klikMenu(item.id)"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>

      <button
        type="button"
        @click="emit('toggle-theme')"
        aria-label="Ganti tema"
        class="w-10 h-10 shrink-0 rounded-full flex items-center justify-center
        bg-white text-slate-800 dark:bg-slate-900 dark:text-yellow-400"
      >
        <i :class="props.isDark ? 'ri-sun-line' : 'ri-moon-line'" class="text-xl"></i>
      </button>

      <button
        type="button"
        class="md:hidden w-10 h-10 ml-2 shrink-0 rounded-full flex items-center justify-center"
        aria-label="Buka menu"
        aria-controls="menu-utama"
        :aria-expanded="terbuka"
        @click="terbuka = !terbuka"
      >
        <i :class="terbuka ? 'ri-close-line' : 'ri-menu-line'" class="text-2xl"></i>
      </button>
    </nav>
  </header>
</template>
