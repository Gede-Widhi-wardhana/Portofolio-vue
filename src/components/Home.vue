<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { icons, listIcons, listProyek } from '../data/portofolio.js'
import { Icon } from '@iconify/vue'

import ProyekCarousel from './ProyekCarousel.vue'


// Formulir kontak
const form = ref({
  name: '',
  email: '',
  message: '',
  website: '',
})

const sending = ref(false)
const feedback = ref('')
const feedbackSuccess = ref(false)

const submitContact = async () => {
  sending.value = true
  feedback.value = ''

  try {
    // Mengirim data formulir ke backend Vercel
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form.value),
    })

    const result = await response.json().catch(() => ({}))

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Gagal mengirim pesan.')
    }

    feedback.value = 'Pesan berhasil dikirim! Terima kasih sudah menghubungi saya.'
    feedbackSuccess.value = true

    form.value = {
      name: '',
      email: '',
      message: '',
      website: '',
    }

  } catch (error) {
    feedback.value = error.message || 'Terjadi kesalahan. Silakan coba lagi.'
    feedbackSuccess.value = false

  } finally {
    sending.value = false
  }
}
// Efek mengetik, berhenti setelah teks selesai
const teks =
  'Saya mahasiswa Informatika Universitas Udayana yang tertarik pada pengembangan web, basis data, dan analisis data.'

const tanpaAnimasi = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const displayedText = ref(tanpaAnimasi ? teks : '')
let timer = null

const typeEffect = () => {
  if (displayedText.value.length >= teks.length) return
  displayedText.value = teks.substring(0, displayedText.value.length + 1)
  timer = setTimeout(typeEffect, 30)
}

onMounted(typeEffect)
onUnmounted(() => clearTimeout(timer))
</script>
    
<template>
      <!-- Hero Section -->
      <section id="beranda" class="grid md:grid-cols-2 grid-cols-1 items-center pt-12 md:pt-4 lg:pt-0 lg:-mt-16 gap-6">
        <div class="animate__animated animate__fadeInUp">
          <div class="flex items-center gap-3 mb-6 bg-indigo-300 dark:bg-slate-800 w-fit p-4 rounded-2xl transition-colors duration-300">
            <img
              src="/assets/foto-profil.webp"
              alt="Gede Widhi Wardhana"
              class="w-10 rounded-md"
              loading="lazy"/>
            <q class="text-black dark:text-fuchsia-400 transition-colors duration-300">
              Ngoding itu seru, kalau ada yang semangatin.
            </q>
          </div>          
          
          <h1 class="text-4xl sm:text-5xl font-bold mb-6">
            Hai, saya Gede Widhi Wardhana
          </h1>
          <span class="block min-h-18">
            {{ displayedText }}<span class="animate-pulse">|</span>
          </span>

          <div class="flex gap-4 mt-10">
            <a
              href="https://drive.google.com/file/d/1kh0l1rBcizcEWETtG7dbvsBIvXGAftHp/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              class="bg-indigo-300 p-4 rounded-2xl hover:bg-indigo-400 dark:bg-slate-800 dark:hover:bg-slate-700 dark:hover:text-fuchsia-400"
            >
              Download CV
            </a>

            <a
              href="#proyek"
              class="bg-indigo-300 p-4 rounded-2xl hover:bg-indigo-400 dark:bg-slate-800 dark:hover:bg-slate-700 dark:hover:text-fuchsia-400"
            >
              Lihat Project
            </a>
          </div>
        </div>

        <img
          src="/assets/foto-profil.webp"
          alt="Gede Widhi Wardhana"
          class="w-full max-w-125 mx-auto rounded-4xl md:ml-auto animate__animated animate__fadeInUp"
        />
      </section>

      <!-- Tools Section -->
      <section id="tentang" class="mt-32 py-10">
        <div class = "mb-20 dark:bg-slate-800 transition-colors duration-300 xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-indigo-300 rounded-lg" data-aos="fade-up" data-aos-duration="300">
          <p
            class="text-base/loose mb-10 sm:text-justify"
          >
            Saya mahasiswa semester 5 Program Studi Informatika,
            FMIPA Universitas Udayana. Saya tertarik pada
            pengembangan web, pengelolaan basis data, dan analisis
            data. Saya pernah mengembangkan sistem informasi dengan
            PHP dan Laravel, merancang basis data MySQL lengkap
            dengan pengaturan hak akses pengguna, membuat sistem
            monitoring parkir berbasis IoT dengan ESP32, serta
            menerapkan algoritma pohon keputusan ID3 dengan Python.
            Saya terbiasa bekerja dalam tim, cepat beradaptasi, dan
            memanfaatkan AI sebagai alat bantu dalam pemrograman.
            Saat ini saya terus mengasah kemampuan di bidang web dan
            data, dan terbuka untuk kesempatan magang (PKL) maupun
            kolaborasi proyek.
          </p>

          <div class="flex items-center justify-between">
            <img
              src="/assets/foto-profil.webp"
              alt="Foto profil"
              class="w-12 rounded-md hidden sm:block"
              loading="lazy"
            />

            <div class="flex items-center gap-6">
              <div>
                <p class="text-4xl mb-1">
                  {{ listProyek.length }}
                </p>
                <p>Project Selesai</p>
              </div>

              <div>
                <p class="text-4xl mb-1">
                  2 <span class="text-fuchsia-800 dark:text-fuchsia-400">+</span>
                </p>
                <p>Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>

        <h2 class="text-4xl font-bold mt-20 mb-4" data-aos="fade-up">
          Tools yang digunakan
        </h2>

        <div class="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 mt-10" data-aos="fade-up">
          <div
            v-for="icon in icons"
            :key="icon.name"
            class="flex items-center gap-2 p-3 border border-gray-300 rounded-md transition duration-100 ease-out bg-indigo-300 hover:text-fuchsia-950 hover:bg-indigo-400 hover:-translate-y-3 hover:scale-105 hover:shadow-xl dark:bg-slate-800 dark:hover:bg-slate-700 dark:hover:text-fuchsia-400"
          >
            <Icon :icon="listIcons[icon.key]" width="35" height="35" aria-hidden="true" />

            <div>
              <h4 class="font-bold">{{ icon.name }}</h4>
              <p class="opacity-50">{{ icon.category }}</p>
            </div>
          </div>
        </div>
      </section>

            <!-- Project Section -->
      <section id="proyek" class="mt-32 py-10" >
        <h2 class="text-center text-4xl font-bold mt-10" data-aos="fade-up">
          Project
        </h2>

        <ProyekCarousel />
      </section>

      <!-- Contact Section -->
            
      <section id="kontak" class="mt-32 py-10" data-aos="fade-up">

        <h2 class="text-4xl font-bold text-center mb-4">
          Kontak
        </h2>

        <p class="text-center mb-10 opacity-70">
          Mari terhubung dengan saya
        </p>

        <form
          @submit.prevent="submitContact"
          class="bg-indigo-300 dark:bg-slate-800
          p-8 sm:p-10 sm:w-125 w-full mx-auto rounded-md
          transition-colors duration-300"
        >

          <div class="flex flex-col gap-6">

            <!-- Nama -->
            <div>
              <label for="nama" class="block mb-2 font-semibold">
                Nama lengkap
              </label>

              <input
                v-model="form.name"
                id="nama"
                name="nama"
                autocomplete="name"
                type="text"
                placeholder="Masukkan nama lengkap..."
                required
                maxlength="100"
                class="w-full border bg-indigo-200 border-indigo-200
                dark:border-slate-600 dark:bg-slate-900
                dark:text-white p-3 rounded-md focus:outline-2 focus:outline-indigo-700 dark:focus:outline-indigo-300"
              />
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block mb-2 font-semibold">
                Email
              </label>

              <input
                v-model="form.email"
                id="email"
                name="email"
                autocomplete="email"
                type="email"
                placeholder="Masukkan email..."
                required
                maxlength="254"
                class="w-full border bg-indigo-200 border-indigo-200
                dark:border-slate-600 dark:bg-slate-900
                dark:text-white p-3 rounded-md focus:outline-2 focus:outline-indigo-700 dark:focus:outline-indigo-300"
              />
            </div>

            <!-- Pesan -->
            <div>
              <label for="pesan" class="block mb-2 font-semibold">
                Pesan
              </label>

              <textarea
                v-model="form.message"
                id="pesan"
                name="pesan"
                autocomplete="off"
                rows="6"
                placeholder="Masukkan pesan..."
                required
                maxlength="3000"
                class="w-full border bg-indigo-200 border-indigo-200
                dark:border-slate-600 dark:bg-slate-900
                dark:text-white p-3 rounded-md focus:outline-2 focus:outline-indigo-700 dark:focus:outline-indigo-300"
              ></textarea>
            </div>

            <!-- Honeypot anti-spam -->
            <input
              v-model="form.website"
              type="text"
              tabindex="-1"
              autocomplete="off"
              aria-hidden="true"
              class="hidden"
            />

            <!-- Feedback -->
            <p
              v-if="feedback"
              role="status"
              class="rounded-md p-3 font-semibold"
              :class="feedbackSuccess ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900'"
            >
              {{ feedback }}
            </p>

            <!-- Tombol -->
            <button
              type="submit"
              :disabled="sending"
              class="bg-indigo-400 hover:bg-indigo-500 border border-indigo-50 px-4 py-2
              disabled:opacity-50 disabled:cursor-not-allowed
              p-3 rounded-lg transition-all"
            >
              <span v-if="sending">
                Mengirim pesan...
              </span>

              <span v-else>
                Kirim Pesan
              </span>
            </button>

          </div>
        </form>
      </section>
  </template>