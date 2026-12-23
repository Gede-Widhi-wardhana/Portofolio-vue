<script setup>
import { ref } from 'vue'
import { listTools, listProyek } from '../data/portofolio.js'
import heroImage from '/public/assets/Gede Widhi Wardhana.png'
import { onMounted, onUnmounted } from 'vue'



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

//text type

const texts = [
  'Saya mahasiswa Informatika Universitas Udayana yang tertarik pada pengembangan web basis data, dan analisis data.'
]

const displayedText = ref('')
const textIndex = ref(0)
const isDeleting = false

let timer = null

const typeEffect = () => {
  const currentText = texts[textIndex.value]

  if (!isDeleting.value) {
    displayedText.value = currentText.substring(
      0,
      displayedText.value.length + 1
    )

    if (displayedText.value === '') {
      isDeleting.value = false
      textIndex.value = (textIndex.value + 1) % texts.length
    }
  }

  timer = setTimeout(typeEffect, 40)
}

onMounted(() => {
  typeEffect()
})

onUnmounted(() => {
  clearTimeout(timer)
})
</script>
    
<template>
      <!-- Hero Section -->
      <section id="beranda" class="grid md:grid-cols-2 grid-cols-1 items-center pt-10 gap-6">
        <div class="animate__animated animate__fadeInUp animate__delay-1s">
          <h1 class="text-5xl font-bold mb-6">
            Hai, saya Gede Widhi Wardhana
          </h1>
          <span class="text-white-500">
            {{ displayedText }}<span class="animate-pulse">|</span>
          </span>

          <div class="flex gap-4 mt-10">
            <a
              href="https://drive.google.com/file/d/1kh0l1rBcizcEWETtG7dbvsBIvXGAftHp/view?usp=sharing"
              class="bg-indigo-600 p-4 rounded-2xl hover:bg-indigo-500"
            >
              Download CV
            </a>

            <a
              href="#proyek"
              class="bg-indigo-600 p-4 rounded-2xl hover:bg-indigo-500"
            >
              Lihat Project
            </a>
          </div>
        </div>

        <img
          src="/assets/Gede Widhi Wardhana-nbg.png"
          alt="Gede Widhi Wardhana"
          class="w-[500px] rounded-4xl md:ml-auto animate__animated animate__fadeInUp animate__delay-200"
        />
      </section>

      <!-- Tools Section -->
      <section id="tentang" class="mt-32 py-10">
        <div class = "mb-20 dark:bg-slate-800 transition-colors duration-300 xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-indigo-300 rounded-lg" data-aos="fade-up"">
          <p
            style="text-align: justify"
            class="text-base/loose mb-10"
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
              :src="heroImage"
              alt="Foto profil"
              class="w-12 rounded-md hidden sm:block"
              loading="lazy"
            />

            <div class="flex items-center gap-6">
              <div>
                <h1 class="text-4xl mb-1">
                  3<span class="text-blue-500">+</span>
                </h1>
                <p>Project Selesai</p>
              </div>

              <div>
                <h1 class="text-4xl mb-1">
                  2<span class="text-blue-500">+</span>
                </h1>
                <p>Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>

        <h2 class="text-4xl font-bold mt-30 mb-4" data-aos="fade-up">
          Tools yang digunakan
        </h2>

        <div class="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4" data-aos="fade-up">
          <div
            v-for="tool in listTools"
            :key="tool.id"
            class="flex items-center gap-2 p-3 border border-gray-300 rounded-md"
          >
            <img
              :src="tool.gambar"
              :alt="tool.nama"
              class="w-14"
            />

            <div>
              <h4 class="font-bold">{{ tool.nama }}</h4>
              <p class="opacity-50">{{ tool.ket }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Project Section -->
      <section id="proyek" class="mt-32 py-10" >
        <h2 class="text-center text-4xl font-bold mb-10" data-aos="fade-up">
          Project
        </h2>

        <div class="grid xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4" data-aos="fade-up">
          <div
            v-for="proyek in listProyek"
            :key="proyek.id"
            class="p-4 rounded-md bg-sky-900
            dark:bg-slate-800 transition-colors duration-300"
          >
            <img :src="proyek.gambar" :alt="proyek.nama" />

            <h3 class="text-2xl font-bold my-4">
              {{ proyek.nama }}
            </h3>

            <p class="mb-4">
              {{ proyek.desk }}
            </p>

            <div class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="tool in proyek.tools"
                :key="tool"
                class="py-1 px-3 bg-zinc-600 rounded-md"
              >
                {{ tool }}
              </span>
            </div>

            <RouterLink
              :to="`/proyek/${proyek.slug}`"
              class="inline-block bg-indigo-600 hover:bg-indigo-500 p-2 rounded-lg mr-2"
            >
              Lihat Detail
            </RouterLink>

          </div>
        </div>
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
          class="bg-sky-900 dark:bg-slate-800
          p-8 sm:p-10 sm:w-[500px] w-full mx-auto rounded-md
          transition-colors duration-300"
        >

          <div class="flex flex-col gap-6">

            <!-- Nama -->
            <div>
              <label class="block mb-2 font-semibold">
                Nama lengkap
              </label>

              <input
                v-model="form.name"
                type="text"
                placeholder="Masukkan nama lengkap..."
                required
                maxlength="100"
                class="w-full border border-zinc-600
                dark:border-slate-600 dark:bg-slate-900
                dark:text-white p-3 rounded-md outline-none
                focus:border-blue-500"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block mb-2 font-semibold">
                Email
              </label>

              <input
                v-model="form.email"
                type="email"
                placeholder="Masukkan email..."
                required
                maxlength="254"
                class="w-full border border-zinc-600
                dark:border-slate-600 dark:bg-slate-900
                dark:text-white p-3 rounded-md outline-none
                focus:border-blue-500"
              />
            </div>

            <!-- Pesan -->
            <div>
              <label class="block mb-2 font-semibold">
                Pesan
              </label>

              <textarea
                v-model="form.message"
                rows="6"
                placeholder="Masukkan pesan..."
                required
                maxlength="3000"
                class="w-full border border-zinc-600
                dark:border-slate-600 dark:bg-slate-900
                dark:text-white p-3 rounded-md outline-none
                focus:border-blue-500"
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
              aria-live="polite"
              :class="feedbackSuccess ? 'text-green-300' : 'text-red-300'"
            >
              {{ feedback }}
            </p>

            <!-- Tombol -->
            <button
              type="submit"
              :disabled="sending"
              class="bg-blue-800 hover:bg-blue-700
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