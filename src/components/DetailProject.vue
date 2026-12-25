<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { listProyek } from '../data/portofolio.js'
import { detailProyek } from '../data/detailprj.js'

const route = useRoute()
const pil = 'rounded-full border border-slate-600/40 dark:border-white/30 bg-fuchsia-300 dark:bg-fuchsia-500 px-5 py-2 text-sm font-medium'
// Gabungkan data kartu (portofolio.js) dengan data detail (detailprj.js)
const proyek = computed(() => {
  const item = listProyek.find((p) => p.slug === route.params.slug)
  return item && { ...item, ...detailProyek[item.slug] }
})
</script>

<template>
  <article v-if="proyek" class="max-w-4xl mx-auto py-10">
    <RouterLink to="/#proyek" class="inline-flex items-center gap-2 rounded-full border border-slate-600/40 dark:border-white/30 bg-indigo-300 hover:bg-indigo-400 dark:bg-slate-800 dark:hover:bg-fuchsia-500 px-5 py-2 text-sm font-medium">
      <i class="ri-arrow-left-line "></i> Kembali
    </RouterLink>

    <div v-if="proyek.preview?.length" class="mt-16 space-y-6">
      <img
        v-for="(gambar, i) in proyek.preview"
        :key="gambar"
        :src="gambar"
        :alt="`${proyek.nama} preview ${i + 1}`"
        class="w-full rounded-3xl border border-white/20"
      />
    </div>
    <h1 class="text-4xl md:text-6xl font-bold mt-12 mb-6">{{ proyek.nama }}</h1>
    <p class="text-lg/loose opacity-80 mb-8">{{ proyek.deskripsi || proyek.desk }}</p>

    <ul v-if="proyek.peran?.length" class="flex flex-wrap gap-3 mb-8">
      <li v-for="peran in proyek.peran" :key="peran" :class="pil">{{ peran }}</li>
    </ul>

    <div class="flex flex-wrap gap-4">
      <a
        v-if="proyek.demo"
        :href="proyek.demo"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-full px-7 py-3 font-semibold bg-indigo-600 text-white hover:bg-indigo-700"
      >
        Lihat Demo <i class="ri-external-link-line ml-1"></i>
      </a>

      <a
        :href="proyek.link"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-full px-7 py-3 font-semibold border border-slate-700 bg-indigo-300 hover:bg-indigo-400 dark:border-white/40 dark:bg-slate-800 dark:hover:bg-fuchsia-500"
      >
        GitHub <i class="ri-github-fill ml-1"></i>
      </a>
    </div>

    <section v-if="proyek.studyCase" class="mt-14">
      <h2 class="text-2xl font-bold mb-4">Studi Kasus</h2>
      <p class="leading-loose opacity-80 whitespace-pre-line">{{ proyek.studyCase }}</p>
    </section>

    <section v-if="proyek.client || proyek.tahun" class="mt-14">
      <h2 class="text-2xl font-bold mb-4">Konteks dan Tahun</h2>
      <p class="opacity-80">{{ [proyek.client, proyek.tahun].filter(Boolean).join(' - ') }}</p>
    </section>

    <section v-if="proyek.teknologi?.length" class="mt-14">
      <h2 class="text-2xl font-bold mb-4">Teknologi</h2>
      <ul class="flex flex-wrap gap-3">
        <li v-for="item in proyek.teknologi" :key="item" :class="pil">{{ item }}</li>
      </ul>
    </section>
  </article>

  <div v-else class="text-center py-20">
    <p class="mb-4">Project tidak ditemukan.</p>
    <RouterLink to="/#proyek" class="underline">Kembali ke Project</RouterLink>
  </div>
  
</template>
