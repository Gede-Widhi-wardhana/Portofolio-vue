<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { listProyek } from '../data/portofolio.js'

const total = listProyek.length
const rotasi = ref(0) // posisi putaran, 1 = maju satu kartu
const sedangDigeser = ref(false)
const panggung = ref(null)
const radius = ref(400) // besar lingkaran putaran

const aktif = computed(() => ((Math.round(rotasi.value) % total) + total) % total)

const geser = (arah) => {
  rotasi.value = Math.round(rotasi.value) + arah
}

// Kartu disusun melingkar: yang paling jauh berada di belakang
const gaya = (i) => {
  const sudut = ((i - rotasi.value) / total) * Math.PI * 2
  const samping = Math.sin(sudut)
  const depan = Math.cos(sudut) // 1 = paling depan, -1 = paling belakang
  const skala = Math.max(0.3, 0.5 + 0.55 * depan)
  return {
     transform: `translateX(${samping * radius.value}px) translateZ(${(depan - 1) * radius.value}px) rotateY(${samping * 60}deg) scale(${skala})`,
    filter: `brightness(${0.75 + 0.25 * depan})`,
    zIndex: Math.round(depan * 100) + 100,
  }
}

// Geser dengan mouse atau jari
let awalX = 0
let awalRotasi = 0
let bergerak = false

const gerak = (e) => {
  const jarak = e.clientX - awalX
  if (Math.abs(jarak) > 5) bergerak = true
  if (bergerak) rotasi.value = awalRotasi - jarak / 250
}

const lepas = () => {
  window.removeEventListener('pointermove', gerak)
  window.removeEventListener('pointerup', lepas)
  window.removeEventListener('pointercancel', lepas)
  sedangDigeser.value = false

  // Berhenti tepat di satu kartu, geseran pendek tetap pindah
  const selisih = rotasi.value - awalRotasi
  const langkah = Math.abs(selisih) > 0.15 ? Math.sign(selisih) * Math.max(1, Math.round(Math.abs(selisih))) : 0
  rotasi.value = awalRotasi + langkah
}

const mulai = (e) => {
  if (e.button !== 0) return
  awalX = e.clientX
  awalRotasi = Math.round(rotasi.value)
  bergerak = false
  sedangDigeser.value = true
  window.addEventListener('pointermove', gerak)
  window.addEventListener('pointerup', lepas)
  window.addEventListener('pointercancel', lepas)
}

// Setelah menggeser, jangan sampai tombol ikut terklik
const cegahKlik = (e) => {
  if (bergerak && e.detail !== 0) {
    e.preventDefault()
    e.stopPropagation()
  }
}

// Klik kartu samping untuk membawanya ke depan
const pilih = (i) => {
  let selisih = (i - aktif.value + total) % total
  if (selisih > total / 2) selisih -= total
  geser(selisih)
}

const ukur = () => {
  radius.value = Math.min(350, panggung.value.clientWidth * 0.7)
}

onMounted(() => {
  ukur()
  window.addEventListener('resize', ukur)
})

onUnmounted(() => {
  window.removeEventListener('resize', ukur)
  window.removeEventListener('pointermove', gerak)
  window.removeEventListener('pointerup', lepas)
  window.removeEventListener('pointercancel', lepas)
})
</script>

<template>
  <div
    tabindex="0"
    role="region"
    aria-label="Daftar project, gunakan tombol panah kiri dan kanan"
    @keydown.left.prevent="geser(-1)"
    @keydown.right.prevent="geser(1)"
  >
    <div
      ref="panggung"
      class="grid justify-items-center overflow-hidden py-6 select-none touch-pan-y cursor-grab active:cursor-grabbing"
      style="perspective: 1200px"
      @pointerdown="mulai"
      @dragstart.prevent
      @click.capture="cegahKlik"
    >
      <!-- Semua kartu ditumpuk di sel yang sama -->
      <div
        v-for="(proyek, i) in listProyek"
        :key="proyek.id"
        class="[grid-area:1/1] w-[min(340px,78vw)] mb-3 ease-out"
        :class="sedangDigeser ? 'transition-none' : 'transition-all duration-700'"
        :style="gaya(i)"
        @click="i !== aktif && pilih(i)"
      >
        <div
          :inert="i !== aktif"
          class="h-full flex flex-col p-4 rounded-md bg-indigo-400 dark:bg-slate-800 shadow-xl"
        >
          <img
            :src="proyek.gambar"
            :alt="proyek.nama"
            draggable="false"
            class="w-full aspect-video object-cover object-top rounded"
          />

          <h3 class="text-2xl font-bold my-4">{{ proyek.nama }}</h3>
          <p class="mb-4">{{ proyek.desk }}</p>

          <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="tool in proyek.tools" :key="tool" class="py-1 px-3 bg-purple-300 dark:bg-fuchsia-400 rounded-md">
              {{ tool }}
            </span>
          </div>

          <div class="flex flex-wrap gap-2 mt-auto">
            <RouterLink
              :to="`/proyek/${proyek.slug}`"
              draggable="false"
              class="bg-indigo-300 hover:bg-indigo-200 dark:bg-indigo-600 dark:hover:bg-indigo-500 p-2 rounded-lg"
            >
              Lihat Detail
            </RouterLink>
            <a
              :href="proyek.link"
              target="_blank"
              rel="noopener noreferrer"
              draggable="false"
              class="bg-indigo-300 hover:bg-indigo-200 dark:bg-indigo-600 dark:hover:bg-indigo-500 p-2 rounded-lg"
            >
              Lihat Repository
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-center items-center gap-4 mt-10">
      <button aria-label="Project sebelumnya" class="w-10 h-10 rounded-full bg-indigo-400 hover:bg-indigo-300 dark:bg-blue-800 dark:hover:bg-blue-500" @click="geser(-1)">
        <i class="ri-arrow-left-s-line text-xl"></i>
      </button>
      <span aria-live="polite">{{ aktif + 1 }} / {{ total }}</span>
      <button aria-label="Project berikutnya" class="w-10 h-10 rounded-full bg-indigo-400 hover:bg-indigo-300 dark:bg-blue-800 dark:hover:bg-blue-500" @click="geser(1)">
        <i class="ri-arrow-right-s-line text-xl"></i>
      </button>
    </div>
  </div>
</template>
