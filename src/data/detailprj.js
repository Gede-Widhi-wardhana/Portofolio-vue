// Isi halaman detail project. SEMUA TEKS DI SINI MASIH DUMMY, ganti dengan data aslimu.
// Nama tiap bagian harus sama dengan `slug` di portofolio.js.
// Bagian yang dikosongkan ('' atau []) tidak ditampilkan.

export const detailProyek = {
  'kursus-hobi': {
    deskripsi: 'KUBI (Kursus Hobi) merupakan proyek perancangan platform kursus yang berfokus pada pembelajaran berbagai keterampilan berdasarkan minat dan hobi. Proyek ini bertujuan menghadirkan pengalaman belajar yang lebih mudah diakses melalui platform digital.',
    peran: ['UI/UX Design', 'Determine Features'],
    demo: 'https://example.com', // tombol "View Project"
    studyCase: 'Tidak semua orang memiliki akses atau kemudahan untuk menemukan tempat belajar keterampilan berdasarkan minat dan hobi mereka. KUBI mengangkat konsep platform kursus yang berfokus pada pembelajaran keterampilan sesuai minat pengguna.',
    client: 'Nama Klien / Mata Kuliah / Lomba',
    tahun: '2026',
    teknologi: ['Teknologi 1', 'Teknologi 2', 'Teknologi 3'],
    preview: ['/assets/proyek/KUBI.webp'], // bisa lebih dari satu gambar
  },

  'sierra': {
    deskripsi: 'SIERA (Sistem Informasi E-Surat Informatika) merupakan proyek kelompok perkuliahan yang berfokus pada pengembangan sistem informasi administrasi surat berbasis web. Sistem ini dirancang untuk mendukung pengelolaan surat secara digital melalui antarmuka yang menyediakan dashboard, informasi administrasi, dan pelaporan.',
    peran: ['Frontend Development', 'UI Implementation', 'Dashboard Development', 'Testing & Debugging'],
    demo: 'https://example.com', // tombol "View Project"
    studyCase: 'Pengelolaan surat-menyurat di lingkungan program studi membutuhkan proses administrasi yang terorganisasi. Penggunaan proses manual dapat menyulitkan pencatatan, pemantauan, dan pencarian dokumen surat. SIERA dikembangkan sebagai sistem informasi untuk membantu digitalisasi pengelolaan surat di lingkungan Informatika.',
    client: 'Mata Kuliah Sistem Informasi',
    tahun: '2026',
    teknologi: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
    preview: ['/assets/proyek/SIERA.webp'], // bisa lebih dari satu gambar
  },

  'web-portofolio': {
    deskripsi: 'Web Portofolio adalah Website yang saya buat untuk membantu orang lain mengenal saya lebih jauh. Orang lain dapat melihat deskripsi tengtang saya dan proyek-proyek yang telah saya kerjakan sebelumnya. Orang lain juga dapat menghubungi saya melalui form yang telah disediakan di website ini.',
    peran: ['Fullstack Development', 'UI Implementation', 'Deployment'],
    demo: 'https://example.com', // tombol "View Project"
    studyCase: 'Dalam mencari pekerjaan, saya membutuhkan platform untuk menampilkan deskripsi dan portofolio saya agar dapat dilihat perusahaan dan juga klien.',
    client: 'Website Pribadi',
    tahun: '2026',
    teknologi: ['Vite', 'ReactJS', 'Tailwind CSS', 'AOS'],
    preview: ['/assets/proyek/Portofolio.webp'], // bisa lebih dari satu gambar
  },

  'taniloka': {
    deskripsi: 'TaniLoka merupakan aplikasi marketplace berbasis web yang dirancang untuk memfasilitasi transaksi produk pertanian antara petani dan pengusaha. Platform ini menyediakan pengelolaan produk, keranjang belanja, pemesanan, pembayaran, serta pemantauan status transaksi. Sistem juga dirancang dengan mekanisme penahanan dana hingga pembeli mengonfirmasi penerimaan produk.',
    peran: [ 'Fullstack Development','UI Implementation','Database Design','Deployment'],
    demo: 'https://example.com', // tombol "View Project"
    studyCase: 'Petani sering menghadapi keterbatasan akses untuk memasarkan hasil pertanian secara langsung kepada pembeli atau pelaku usaha. Di sisi lain, pengusaha membutuhkan platform untuk menemukan dan memperoleh produk pertanian dengan lebih mudah. TaniLoka dikembangkan sebagai platform marketplace yang menghubungkan petani dengan pembeli atau pelaku usaha melalui sistem transaksi digital.',
    client: 'Mata Kuliah Desain dan Pengujian Berpusat pada Pengguna (UCD)',
    tahun: '2026',
    teknologi: ['MySQL', 'Tailwind CSS', 'Laravel'],
    preview: ['/assets/proyek/TaniLoka.webp'], // bisa lebih dari satu gambar
  },

  'moviematch': {
    deskripsi: 'MovieMatch merupakan proyek sistem rekomendasi film yang menggunakan pendekatan Content-Based Filtering untuk memberikan rekomendasi berdasarkan kemiripan karakteristik film. Sistem memanfaatkan informasi seperti genre, sinopsis, kata kunci, dan sutradara untuk menghitung tingkat kemiripan antarfilm menggunakan TF-IDF dan Cosine Similarity.',
    peran: ['Backend Development', 'Data Analysis'],
    demo: 'https://example.com', // tombol "View Project"
    studyCase: 'Banyaknya pilihan film membuat pengguna membutuhkan cara untuk menemukan film yang sesuai dengan preferensi mereka. Sistem rekomendasi dapat membantu pengguna menemukan film berdasarkan karakteristik dan kemiripan konten film, tanpa harus bergantung sepenuhnya pada rating pengguna lain.',
    client: 'Mata Kuliah Sains Data',
    tahun: '2026',
    teknologi: ['Python', 'Pandas', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity'],
    preview: ['/assets/proyek/MovieMatch.webp'], // bisa lebih dari satu gambar
  },
}
