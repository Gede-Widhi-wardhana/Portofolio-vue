
<script setup>
import { listTools, listProyek } from './data/portofolio'

import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import PreLoader from './components/PreLoader.vue'
</script>

<template>
  <PreLoader />

  <div class="container mx-auto px-4">
    <Navbar />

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
          src="/assets/Gede Widhi Wardhana.png"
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

        <div class="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          <div
            v-for="proyek in listProyek"
            :key="proyek.id"
            class="p-4 rounded-md bg-sky-900"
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
        <h2 class="text-4xl font-bold text-center mb-10">
          Kontak
        </h2>

        <form
          action="https://formsubmit.co/wardhanagedewidhi@gmail.com"
          method="POST"
          class="bg-sky-900 p-10 sm:w-fit w-full mx-auto rounded-md"
        >
          <div class="flex flex-col gap-6">
            <input
              type="text"
              name="nama"
              placeholder="Nama lengkap"
              required
              class="border border-zinc-600 p-2 rounded-md"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              class="border border-zinc-600 p-2 rounded-md"
            />

            <textarea
              name="pesan"
              rows="7"
              placeholder="Pesan"
              required
              class="border border-zinc-600 p-2 rounded-md"
            ></textarea>

            <button
              type="submit"
              class="bg-blue-800 p-3 rounded-lg hover:bg-blue-700"
            >
              Kirim Pesan
            </button>
          </div>
        </form>
      </section>
    </main>

    <Footer />
  </div>
</template>
