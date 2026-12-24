
<template>
  <footer class=" py-4 flex md:flex-row flex-col gap-6 justify-between items-center bg-[#8fa1eb] dark:bg-slate-800">
    <h2 dark:text- class="text-2xl font-bold">Portofolio</h2>

    <div class="flex gap-7">
      <RouterLink class="rounded-lg p-2 hover:bg-indigo-100 dark:hover:bg-slate-700 hover:text-fuchsia-500" to="/#beranda">Beranda</RouterLink>
      <RouterLink class="rounded-lg p-2 hover:bg-indigo-100 dark:hover:bg-slate-700 hover:text-fuchsia-500" to="/#tentang">Tentang</RouterLink>
      <RouterLink class="rounded-lg p-2 hover:bg-indigo-100 dark:hover:bg-slate-700 hover:text-fuchsia-500" to="/#proyek">Project</RouterLink>
    </div>

    <div class="flex items-center gap-3 text-2xl">
      <a className="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300" href="https://github.com/Gede-Widhi-wardhana">
        <i class="ri-github-fill"></i>
      </a>

      <a className="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300" href="https://www.instagram.com/widdana_/">
        <i class="ri-instagram-fill"></i>
      </a>

      <a className="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300" href="https://www.linkedin.com/in/widhi-wardhana-gede/">
        <i class="ri-linkedin-fill"></i>
      </a>

      <a className="hover:text-indigo-400 hover:bg-white rounded-full transition duration-300 " href="https://wa.me/6285943111974">
        <i class="ri-whatsapp-fill"></i>
      </a>
    </div>
  </footer>
</template>