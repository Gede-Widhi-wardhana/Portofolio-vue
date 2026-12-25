
<template>
  <footer class=" py-4 flex md:flex-row flex-col gap-6 justify-between items-center bg-[#8fa1eb] dark:bg-slate-800">
    <p class="text-2xl font-bold">Portofolio</p>

    <div class="flex flex-wrap justify-center gap-4 sm:gap-7">
      <RouterLink class="rounded-lg p-2 hover:bg-indigo-100 dark:hover:bg-slate-700 hover:text-fuchsia-500" to="/#beranda">Beranda</RouterLink>
      <RouterLink class="rounded-lg p-2 hover:bg-indigo-100 dark:hover:bg-slate-700 hover:text-fuchsia-500" to="/#tentang">Tentang</RouterLink>
      <RouterLink class="rounded-lg p-2 hover:bg-indigo-100 dark:hover:bg-slate-700 hover:text-fuchsia-500" to="/#proyek">Project</RouterLink>
      <RouterLink class="rounded-lg p-2 hover:bg-indigo-100 dark:hover:bg-slate-700 hover:text-fuchsia-500" to="/#kontak">Kontak</RouterLink>
    </div>

    <div class="flex items-center gap-3 text-2xl">
      <a target="_blank" rel="noopener noreferrer" class="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300" aria-label="GitHub" href="https://github.com/Gede-Widhi-wardhana">
        <i class="ri-github-fill"></i>
      </a>

      <a target="_blank" rel="noopener noreferrer" class="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300" aria-label="Instagram" href="https://www.instagram.com/widdana_/">
        <i class="ri-instagram-fill"></i>
      </a>

      <a target="_blank" rel="noopener noreferrer" class="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300" aria-label="LinkedIn" href="https://www.linkedin.com/in/widhi-wardhana-gede/">
        <i class="ri-linkedin-fill"></i>
      </a>

      <a target="_blank" rel="noopener noreferrer" class="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300 " aria-label="WhatsApp" href="https://wa.me/6285943111974">
        <i class="ri-whatsapp-fill"></i>
      </a>
    </div>
  </footer>
</template>