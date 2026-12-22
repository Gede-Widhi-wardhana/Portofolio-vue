
<script setup>
import { ref, onMounted } from 'vue'
import { listTools, listProyek } from './data/portofolio'

import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import PreLoader from './components/PreLoader.vue'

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

    const result = await response.json()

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
      @toggle-theme="toggleTheme"
    />
    
    <main id="beranda">
      <!-- Hero Section -->
      <section class="grid md:grid-cols-2 grid-cols-1 items-center pt-10 gap-6">
        <div>
          <h1 class="text-5xl font-bold mb-6">
            Hai, saya Gede Widhi Wardhana
          </h1>

          <p class="text-base/loose mb-6 opacity-70">
            Saya mahasiswa Informatika Universitas Udayana
            yang tertarik pada pengembangan web,
            basis data, dan analisis data.
          </p>

          <div class="flex gap-4">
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
          class="w-[500px] rounded-4xl md:ml-auto"
        />
      </section>

      <!-- Tools Section -->
      <section id="tentang" class="mt-32 py-10">
        <h2 class="text-4xl font-bold mb-4">
          Tools yang digunakan
        </h2>

        <div class="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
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
      <section id="proyek" class="mt-32 py-10">
        <h2 class="text-center text-4xl font-bold mb-10">
          Project
        </h2>

        <div class="grid xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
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

            <a
              :href="proyek.link"
              target="_blank"
              rel="noopener noreferrer"
              class="bg-blue-800 p-2 rounded-lg"
            >
              Lihat Repository
            </a>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
            
      <section id="kontak" class="mt-32 py-10">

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

    </main>

    <Footer />
  </div>
</div>
</template>

