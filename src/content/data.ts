// Semua isi portofolio ada di sini. Ubah file ini, tampilan ikut berubah.

export const profil = {
  nama: "Akhdan Shalahudin",
  singkat: "Aku Akhdan Shalahudin, software engineer mobile dan AI dari Karawang. Aku juga ngajar coding, dari anak SMP sampai tim perusahaan.",
  deskripsi: "Portofolio Akhdan Shalahudin, software engineer yang fokus di aplikasi mobile dan integrasi AI, sekaligus pengajar coding dan AI.",
  // Email dan WhatsApp diisi lewat environment variable, tidak ditulis di kode. Kosong = tombolnya tidak tampil.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  github: "https://github.com/akhdansh1",
  linkedin: "https://www.linkedin.com/in/akhdan-shalahudin-12232b271",
  instagram: "https://www.instagram.com/akhdansh_",
};

export const rintiskode = "https://rintiskode.vercel.app";

export const url = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export type Layar = { src: string; alt: string };
export type Proyek = {
  slug: string;
  nama: string;
  kategori: string;
  waktu?: string;
  peran?: string;
  ringkas: string;
  poin: string[];
  stack: { nama: string; logo?: string }[];
  tautan: { label: string; href: string }[];
  layar: Layar[];
  bentuk: "hp" | "desktop";
  latar: string;
  catatan?: string;
  // Tiga proyek andalan: tampil di HP besar halaman depan dan jadi studi kasus.
  utama?: boolean;
  // Kalimat pendek di bawah HP pada halaman depan
  status?: string;
  // Tiga hal yang paling penting dibaca recruiter
  sorot?: { angka: string; isi: string }[];
  // Ikut tampil di rintiskode. Jangan nyalakan untuk proyek yang menyebut kampus atau tempat kerja.
  rintiskode?: boolean;
};

// Isi mengikuti CV. Kalau CV berubah, ubah juga di sini.
export const proyek: Proyek[] = [
  {
    slug: "ai-kakao",
    nama: "AI Kakao",
    kategori: "Aplikasi Android",
    waktu: "Apr – Des 2026",
    peran: "PT Berau Coal × LP3B ITSB, tim 4 orang",
    ringkas: "Sistem digitalisasi kebun dan diagnosis penyakit kakao buat petani mitra: aplikasi Android, backend, dan dashboard admin.",
    poin: [
      "Aplikasi Android native buat petani mitra, dengan pendaftaran lewat scan KTP (OCR di HP), login kode SIDX dan PIN, serta peta kebun dari poligon survei.",
      "Foto tetap bisa diambil tanpa sinyal. Aplikasi mengecek GPS di dalam area kebun, lalu mengirim fotonya otomatis saat koneksi kembali.",
      "Backend menjalankan model deteksi penyakit di GPU, lengkap dengan antrean proses, data cuaca BMKG, dan penjelasan gejala, pencegahan, serta penanganan.",
      "Tersambung ke dashboard admin NocoBase buat verifikasi pendaftar dan sinkronisasi data petani.",
      "Ikut mengurus deployment server dan mendampingi sesi UAT bareng tim klien.",
    ],
    stack: [
      { nama: "Kotlin", logo: "kotlin" },
      { nama: "Jetpack Compose", logo: "jetpackcompose" },
      { nama: "FastAPI", logo: "fastapi" },
      { nama: "PostgreSQL", logo: "postgresql" },
      { nama: "PostGIS" },
      { nama: "NocoBase" },
      { nama: "Tailscale", logo: "tailscale" },
    ],
    tautan: [],
    layar: [
      { src: "/proyek/aikakao-beranda.webp", alt: "Beranda AI Kakao: cuaca, daftar kebun dengan status kesehatan, dan ringkasan foto minggu ini" },
      { src: "/proyek/aikakao-mulai.webp", alt: "Layar mulai AI Kakao dengan pilihan masuk atau daftar baru dengan KTP" },
    ],
    bentuk: "hp",
    catatan: "Tampilan aplikasi memakai data contoh.",
    latar: "#6E4BFF",
    utama: true,
    status: "Foto disimpan dulu, terkirim saat ada sinyal",
    sorot: [
      { angka: "Offline", isi: "Foto tetap bisa diambil di kebun tanpa sinyal" },
      { angka: "OCR", isi: "Data KTP dibaca langsung di HP saat pendaftaran" },
      { angka: "4 orang", isi: "Dikerjakan satu tim, dari aplikasi sampai server" },
    ],
  },
  {
    slug: "kakao-lens",
    nama: "Kakao Lens",
    kategori: "Aplikasi Android",
    waktu: "2026",
    peran: "Proyek capstone, Software Engineer, tim 3 orang",
    ringkas: "Aplikasi yang mengenali penyakit dan hama kakao dari foto langsung di HP, tanpa internet.",
    poin: [
      "Model YOLO26 berjalan di HP, jadi deteksi tetap jalan tanpa jaringan.",
      "Server sinkronisasi sendiri dengan login Google, supaya data bisa dipulihkan di HP baru.",
      "Diukur lewat mode riset bawaan: sekitar 0,4 detik per foto di HP kelas menengah.",
      "Diagnosisnya tetap sama untuk 29 dari 30 foto setelah dikompresi JPEG berat.",
      "Menyiapkan rilis Google Play, termasuk kebijakan privasi dan akun developer.",
    ],
    stack: [
      { nama: "Kotlin", logo: "kotlin" },
      { nama: "YOLO", logo: "yolo" },
      { nama: "FastAPI", logo: "fastapi" },
      { nama: "PostgreSQL", logo: "postgresql" },
      { nama: "Cloudflare Tunnel", logo: "cloudflare" },
    ],
    tautan: [],
    layar: [
      { src: "/proyek/kakaolens-beranda.webp", alt: "Beranda Kakao Lens: cuaca kebun dan ringkasan kondisi buah yang diperiksa" },
      { src: "/proyek/kakaolens-perawatan.webp", alt: "Formulir catatan perawatan kebun di Kakao Lens" },
      { src: "/proyek/kakaolens-pembuka.webp", alt: "Layar pembuka Kakao Lens" },
    ],
    bentuk: "hp",
    catatan: "Tampilan aplikasi memakai data contoh.",
    latar: "#3BE3FF",
    utama: true,
    status: "Penyakit dikenali di HP, tanpa internet",
    sorot: [
      { angka: "0,4 detik", isi: "Kira-kira waktu deteksi per foto di HP kelas menengah" },
      { angka: "29 dari 30", isi: "Diagnosis tetap sama setelah foto dikompresi berat" },
      { angka: "Di HP", isi: "Model YOLO26 berjalan penuh tanpa internet" },
    ],
  },
  {
    slug: "siagamagma",
    nama: "SiagaMagma",
    kategori: "Aplikasi Android",
    waktu: "Des 2026",
    peran: "Ketua tim, MAGMA API Hack 2026 (Badan Geologi, PVMBG)",
    ringkas: "Info gunung api, gempa bumi, dan gerakan tanah dalam satu aplikasi. Masuk 10 besar MAGMA API Hack 2026.",
    poin: [
      "Menampilkan tingkat aktivitas gunung api, gempa bumi, gerakan tanah, dan risiko bencana di lokasi pengguna dari MAGMA Indonesia Open API.",
      "Peta OpenStreetMap dan notifikasi saat status gunung berubah.",
      "Backend perantara yang menjaga kredensial API tetap di server dan membatasi jumlah permintaan.",
      "Data terakhir tetap bisa dibuka saat API sumbernya sedang bermasalah.",
    ],
    stack: [
      { nama: "Kotlin", logo: "kotlin" },
      { nama: "Jetpack Compose", logo: "jetpackcompose" },
      { nama: "FastAPI", logo: "fastapi" },
      { nama: "Python", logo: "python" },
      { nama: "OpenStreetMap" },
    ],
    tautan: [
      { label: "Unduh APK", href: "https://github.com/akhdansh1/siagamagma/releases" },
      { label: "Lihat kode", href: "https://github.com/akhdansh1/siagamagma" },
    ],
    layar: [
      { src: "/proyek/siagamagma-beranda.webp", alt: "Beranda SiagaMagma: gunung api terdekat dan zona rawan bencana di lokasi pengguna" },
      { src: "/proyek/siagamagma-daftar.webp", alt: "Daftar gunung api dengan label tingkat aktivitas" },
      { src: "/proyek/siagamagma-detail.webp", alt: "Detail Gunung Anak Krakatau berisi status dan rekomendasi resmi" },
      { src: "/proyek/siagamagma-gempa.webp", alt: "Daftar kajian gempa bumi beserta magnitudo dan kedalaman" },
    ],
    bentuk: "hp",
    latar: "#3BE3FF",
    catatan: "Tangkapan layar memakai data contoh. SiagaMagma bukan kanal peringatan resmi PVMBG.",
    utama: true,
    status: "Status gunung berubah, notifikasi masuk",
    sorot: [
      { angka: "10 besar", isi: "MAGMA API Hack 2026, Badan Geologi" },
      { angka: "Ketua tim", isi: "Aplikasi Android dan backend FastAPI dikerjakan bareng tim" },
      { angka: "Cadangan", isi: "Data terakhir tetap terbuka saat API gangguan" },
    ],
    rintiskode: true,
  },
  {
    slug: "skytrack",
    nama: "SkyTrack",
    kategori: "Aplikasi mobile",
    waktu: "Feb – Jul 2026",
    ringkas: "Aplikasi cuaca dengan prakiraan 5 hari, kota favorit, dan jurnal cuaca pribadi.",
    poin: [
      "Cuaca terkini dari Open-Meteo sesuai lokasi GPS pengguna.",
      "Prakiraan 5 hari, pencarian kota, dan daftar kota favorit.",
      "Jurnal cuaca pribadi yang bisa ditambah, diubah, dan dihapus.",
      "Login dan penyimpanan data dengan Firebase.",
      "Dikerjakan dalam dua iterasi prototipe, lalu dikemas jadi APK dengan EAS Build.",
    ],
    stack: [
      { nama: "React Native", logo: "reactnative" },
      { nama: "Expo", logo: "expo" },
      { nama: "Firebase", logo: "firebase" },
      { nama: "Open-Meteo" },
    ],
    tautan: [{ label: "Lihat kode", href: "https://github.com/akhdansh1/skytrack" }],
    layar: [{ src: "/proyek/skytrack-beranda.webp", alt: "Beranda SkyTrack: suhu 32 derajat, kelembapan, angin, dan prakiraan 5 hari" }],
    bentuk: "hp",
    latar: "#6E4BFF",
    rintiskode: true,
  },
  {
    slug: "t-connect",
    nama: "T-Connect",
    kategori: "Aplikasi mobile",
    waktu: "Sep – Des 2025",
    peran: "PT Trisurya Solusindo Utama",
    ringkas: "Aplikasi timbangan digital dengan mode biasa, hitung, dan statistik.",
    poin: [
      "Tersambung ke timbangan lewat USB OTG, Bluetooth, dan komunikasi serial.",
      "Hasil timbang disimpan di HP dengan SQLite.",
      "Cetak hasil ke printer dengan format ESC/POS dan TSPL.",
    ],
    stack: [
      { nama: "Flutter", logo: "flutter" },
      { nama: "Dart", logo: "dart" },
      { nama: "SQLite", logo: "sqlite" },
    ],
    tautan: [],
    layar: [{ src: "/proyek/tconnect-timbang.webp", alt: "Layar timbang T-Connect dengan berat bersih, batas berat, dan data produk" }],
    bentuk: "hp",
    latar: "#8468FF",
  },
  {
    slug: "impact",
    nama: "IMPACT",
    kategori: "Aplikasi web",
    waktu: "Des 2026",
    peran: "Proyek freelance, PT Indoprima Gemilang",
    ringkas: "Prototipe katalog pengadaan dengan AI, buat membandingkan harga pembelian lama, supplier, dan pasar.",
    poin: [
      "Mengimpor data barang dari Microsoft AX, dengan tampilan berbeda untuk tim pembelian, pemohon internal, dan supplier.",
      "Modul Python mengumpulkan data produk marketplace setiap hari, lalu mencocokkannya dengan katalog memakai embeddings Gemini dan AI reranking.",
      "Menyatukan riwayat pembelian, harga terbaru supplier, dan data harga dari Excel.",
    ],
    stack: [
      { nama: "React", logo: "react" },
      { nama: "TypeScript", logo: "typescript" },
      { nama: "Supabase", logo: "supabase" },
      { nama: "Cloudflare Workers", logo: "cloudflareworkers" },
      { nama: "Python", logo: "python" },
      { nama: "Gemini", logo: "gemini" },
    ],
    tautan: [],
    layar: [],
    bentuk: "desktop",
    latar: "#3BE3FF",
  },
  {
    slug: "orbit",
    nama: "ORBIT",
    kategori: "Aplikasi web",
    peran: "Indoprima Opportunity Engine",
    ringkas: "Platform yang mencari tender publik dan mencocokkannya dengan katalog produk supplier.",
    poin: [
      "Mengumpulkan daftar tender publik secara otomatis.",
      "Mencocokkan isi tender dengan katalog produk supplier.",
      "Menampilkan peluang tender yang relevan buat diikuti.",
    ],
    stack: [{ nama: "Supabase", logo: "supabase" }, { nama: "Web Scraping" }],
    tautan: [],
    layar: [],
    bentuk: "desktop",
    latar: "#6E4BFF",
  },
  {
    slug: "suzys-kitchen-pos",
    nama: "Suzy's Kitchen POS",
    kategori: "Aplikasi web",
    ringkas: "Aplikasi kasir buat outlet makanan yang menjalankan beberapa brand sekaligus.",
    poin: [
      "Layar kasir, kategori varian menu bersama, login PIN, dan cetak struk thermal.",
      "HPP berbasis resep, catatan produksi, stok dan stock opname, serta purchase order.",
      "Laporan penjualan lengkap dengan analisis laba dan titik impas.",
      "AI membaca screenshot pesanan GoFood dan ShopeeFood, lalu mencocokkannya ke menu brand yang tepat.",
    ],
    stack: [
      { nama: "Laravel", logo: "laravel" },
      { nama: "MySQL", logo: "mysql" },
      { nama: "Gemini", logo: "gemini" },
    ],
    tautan: [],
    layar: [],
    bentuk: "desktop",
    latar: "#8468FF",
  },
  {
    slug: "scholar-itsb",
    nama: "Scholar ITSB",
    kategori: "Aplikasi web",
    waktu: "Sep 2026",
    ringkas: "Direktori peneliti dan publikasi ITSB yang datanya diambil dari SINTA.",
    poin: [
      "Scraper Python mengambil profil peneliti dan publikasi dari SINTA. Kalau dijalankan ulang, datanya diperbarui dan nggak dobel.",
      "REST API dengan pencarian, filter, dan pembagian halaman.",
      "Halaman profil peneliti, katalog publikasi, dan filter bidang penelitian.",
    ],
    stack: [
      { nama: "Python", logo: "python" },
      { nama: "FastAPI", logo: "fastapi" },
      { nama: "SQLite", logo: "sqlite" },
      { nama: "Next.js", logo: "nextjs" },
    ],
    tautan: [{ label: "Lihat kode", href: "https://github.com/akhdansh1/scholar-itsb" }],
    layar: [],
    bentuk: "desktop",
    latar: "#3BE3FF",
  },
  {
    slug: "dcn-itsb",
    nama: "DCN ITSB",
    kategori: "Aplikasi web",
    waktu: "Apr 2026",
    peran: "Dicoding Community Network ITSB",
    ringkas: "Platform komunitas dan belajar: modul, acara, forum diskusi, dan profil anggota.",
    poin: [
      "Modul belajar, acara, forum diskusi, dan profil anggota dengan login JWT.",
      "Panel admin buat mengelola anggota, modul, acara, badge, dan moderasi forum.",
      "Dikemas dengan Docker Compose di belakang reverse proxy Nginx.",
    ],
    stack: [
      { nama: "React", logo: "react" },
      { nama: "Tailwind CSS", logo: "tailwindcss" },
      { nama: "Node.js", logo: "nodejs" },
      { nama: "Express", logo: "express" },
      { nama: "PostgreSQL", logo: "postgresql" },
      { nama: "Docker Compose", logo: "docker" },
      { nama: "Nginx", logo: "nginx" },
    ],
    tautan: [{ label: "Lihat kode", href: "https://github.com/akhdansh1/dcn-itsb" }],
    layar: [],
    bentuk: "desktop",
    latar: "#6E4BFF",
  },
  {
    slug: "quiz-blast",
    nama: "Quiz Blast",
    kategori: "Aplikasi web",
    waktu: "Mar 2026",
    ringkas: "Kuis bareng secara langsung buat webinar dan kelas, dengan papan skor real time.",
    poin: [
      "Peserta masuk pakai kode ruangan 6 karakter.",
      "Semua menjawab sesuai kecepatan masing-masing.",
      "Papan skor tersinkron langsung di semua perangkat.",
    ],
    stack: [
      { nama: "React", logo: "react" },
      { nama: "Vite", logo: "vitejs" },
      { nama: "Firebase", logo: "firebase" },
      { nama: "Vercel", logo: "vercel" },
    ],
    tautan: [
      { label: "Buka demo", href: "https://quiz-green-chi-64.vercel.app/" },
      { label: "Lihat kode", href: "https://github.com/akhdansh1/quiz-blast" },
    ],
    layar: [{ src: "/proyek/quizblast-awal.webp", alt: "Halaman awal Quiz Blast dengan pilihan jadi pembawa acara atau peserta" }],
    bentuk: "desktop",
    latar: "#8468FF",
    rintiskode: true,
  },
];

export const perjalanan: { waktu: string; peran: string; tempat: string; poin: string[] }[] = [
  {
    waktu: "Apr – Des 2026",
    peran: "Mobile Application Developer, magang",
    tempat: "PT Berau Coal, hybrid",
    poin: [
      "Mengembangkan AI Kakao dalam tim 4 orang: aplikasi Android, backend, dan integrasi dashboard admin.",
      "Bikin fitur foto offline dengan cek GPS kebun dan unggah otomatis di belakang layar.",
      "Mengurus deployment server dan sesi UAT, lalu mengubah masukan klien jadi fitur.",
    ],
  },
  {
    waktu: "Jul 2026 – sekarang",
    peran: "Master Teacher, Coding & AI",
    tempat: "Kalananti by Ruangguru, hybrid",
    poin: [
      "Ngajar MIT App Inventor ke siswa SMP dan Python lewat Google Colab ke siswa SMA.",
      "Mendampingi praktik, cari solusi saat error, sampai proyek siswa selesai.",
    ],
  },
  {
    waktu: "Jul – Okt 2026",
    peran: "Facilitator, Google Skills Arcade 2026",
    tempat: "Google Cloud Skills Boost, remote",
    poin: ["Membantu peserta menyelesaikan materi Google Cloud, hands-on lab, dan tantangan Arcade."],
  },
  {
    waktu: "Sep – Des 2025",
    peran: "Mobile Developer, magang",
    tempat: "PT Trisurya Solusindo Utama (T-Connect), on-site",
    poin: [
      "Bikin aplikasi lintas platform dengan Flutter, clean architecture, dan REST API.",
      "Kerja bareng tim frontend dan backend dengan cara agile.",
    ],
  },
  {
    waktu: "Jul 2025 – sekarang",
    peran: "Corporate Trainer & Software Engineer",
    tempat: "Eduprima Education Group, freelance",
    poin: [
      "Ngasih training AI, generative AI, dan prompt engineering, termasuk program beberapa sesi buat departemen IT perusahaan.",
      "Mengembangkan dan merawat aplikasi buat kebutuhan operasional dan edukasi.",
    ],
  },
  {
    waktu: "Jul 2024 – Jan 2025",
    peran: "Community Manager & Social Media Specialist, magang",
    tempat: "PT Renjana Sinergi Indonesia, remote",
    poin: ["Mengelola komunitas, acara, dan konten media sosial, lalu menyesuaikan strateginya dari data performa."],
  },
];

export const pendidikan = [
  { waktu: "Sep 2023 – sekarang", nama: "Institut Teknologi Sains Bandung (ITSB)", isi: "S1 Informatika, IPK 3,44 dari 4,00" },
  { waktu: "Jul 2020 – Mei 2023", nama: "SMAN 1 Cikampek", isi: "Nilai akhir 90,73 dari 100" },
];

export const bahasa = "Indonesia (bahasa ibu) dan Inggris (level profesional)";

export const sertifikat: { nama: string; oleh: string; href?: string }[] = [
  { nama: "ServiceNow App Developer", oleh: "SmartBridge Indonesia, Des 2026" },
  { nama: "Oracle Certified Foundations Associate", oleh: "Oracle, Jun 2026", href: "https://drive.google.com/file/d/1-BILre_cifMZoif8paDHv6ECpca35EBz/view" },
  { nama: "Badan Ekraf Digital Talent 2026", oleh: "Dicoding Indonesia, Mei 2026" },
  { nama: "Google Cloud Big Data and Machine Learning Fundamentals", oleh: "Google, Mei 2026", href: "https://www.skills.google/public_profiles/3c46f686-730b-4bd7-9067-823509a9f726/badges/24578964" },
  { nama: "Spec-Driven Development dengan Kiro", oleh: "Dicoding Indonesia, Apr 2026", href: "https://www.dicoding.com/certificates/JMZVO3VY3XN9" },
  { nama: "Belajar Pengembangan Web Intermediate", oleh: "Dicoding Indonesia, Mar 2026", href: "https://www.dicoding.com/certificates/98XW0430LXM3" },
  { nama: "Belajar Machine Learning untuk Pemula", oleh: "Dicoding Indonesia, Feb 2026", href: "https://www.dicoding.com/certificates/2VX3580J3PYQ" },
  { nama: "Artificial Intelligence Technology and Applications", oleh: "Huawei ICT Academy, Feb 2026", href: "https://drive.google.com/file/d/149G3rjPnNgf5kzvK8ttgSeFmAbwW8-_0/view" },
  { nama: "Memulai Pemrograman dengan Kotlin", oleh: "Dicoding Indonesia, Jan 2026", href: "https://www.dicoding.com/certificates/GRX5J6D3KX0M" },
  { nama: "Membangun Aplikasi Gen AI dengan Microsoft Azure", oleh: "Dicoding Indonesia, Nov 2025", href: "https://www.dicoding.com/certificates/NVP7JWOOOXR0" },
  { nama: "Develop a RAG-Based Solution with Your Own Data Using Microsoft Foundry", oleh: "Microsoft Learn, Jun 2025", href: "https://learn.microsoft.com/id-id/users/akhdanshalahudin-6481/achievements/ye5ea9wr" },
  { nama: "Use Generative AI for Software Development", oleh: "IBM, Jun 2025", href: "https://drive.google.com/file/d/1rVEY-27D6reeMxwIolYnwLL4EyGDa0qU/view" },
  { nama: "Belajar Back-End Pemula dengan JavaScript", oleh: "Dicoding Indonesia, Apr 2025", href: "https://www.dicoding.com/certificates/KEXL7W6L4XG2" },
  { nama: "Google Play Academy Store Listing Certificate", oleh: "Google, Apr 2025", href: "https://www.credential.net/4ad398b8-9cb8-4504-8810-d6488d224399" },
  { nama: "Cloud Practitioner Essentials (AWS Cloud)", oleh: "Dicoding Indonesia, Mei 2024", href: "https://www.dicoding.com/certificates/2VX3RY4LVZYQ" },
];
export const semuaSertifikat = `${profil.linkedin}/details/certifications`;

export const penghargaan = [
  { nama: "10 besar MAGMA API Hack 2026", oleh: "Badan Geologi, Kementerian ESDM, Des 2026" },
  { nama: "Juara 1 desain poster The Forsma ITSB 2024", oleh: "BEM & KM ITSB, Mei 2024" },
  { nama: "Medali emas Biologi, Indonesian Youth Science Olympiad 2024", oleh: "Divya Competition, Jul 2024" },
  { nama: "Medali emas Biologi, National Academic Competition for Pancasila Day 2024", oleh: "Divya Competition, 2024" },
];

export const organisasi = [
  { nama: "Dicoding Community Network", oleh: "ITSB Community Lead dan National Builder" },
  { nama: "Himpunan Mahasiswa Informatika (HMIF) ITSB", oleh: "Division Leader, Entrepreneurship" },
  { nama: "Senyum Anak Nusantara Chapter Karawang", oleh: "Public Relations" },
  { nama: "GEMA Event by FYP Media", oleh: "Divisi Logistik" },
  { nama: "Anggota komunitas", oleh: "GDG Jakarta, GDG Cloud Jakarta, beberapa GDG on Campus, Google Maps Platform Innovators, Google Cloud & NVIDIA Community, dan Novo Club Batch 3" },
];

/** Angka di bawah halaman depan. Semuanya dari CV. */
export const bukti = [
  { angka: "10 besar", isi: "MAGMA API Hack 2026 dari Badan Geologi", href: "/proyek/siagamagma" },
  { angka: "0,4 detik", isi: "deteksi penyakit kakao per foto, langsung di HP", href: "/proyek/kakao-lens" },
  { angka: "11 proyek", isi: "mobile, web, dan AI yang pernah aku kerjakan", href: "/#proyek" },
  { angka: "50+", isi: "sertifikat dari Google, Oracle, Microsoft, dan lainnya", href: "/#sertifikat" },
];

export type StackItem = { name: string; logo?: string };
export type StackRow = { label: string; duration: number; items: StackItem[] };

// `logo` = nama file di public/logos (logo resmi). Tanpa `logo` = tampil sebagai chip teks,
// dipakai untuk konsep atau tools yang belum punya logo resmi di sini.
export const stack: StackRow[] = [
  {
    label: "Bahasa pemrograman",
    duration: 38,
    items: [
      { name: "Kotlin", logo: "kotlin" },
      { name: "Java", logo: "java" },
      { name: "Dart", logo: "dart" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "Python", logo: "python" },
      { name: "PHP", logo: "php" },
      { name: "SQL" },
    ],
  },
  {
    label: "Mobile",
    duration: 46,
    items: [
      { name: "Android", logo: "android" },
      { name: "Jetpack Compose", logo: "jetpackcompose" },
      { name: "Flutter", logo: "flutter" },
      { name: "React Native", logo: "reactnative" },
      { name: "Expo", logo: "expo" },
      { name: "MVVM" },
      { name: "CameraX" },
      { name: "ML Kit" },
      { name: "Room" },
      { name: "WorkManager" },
      { name: "Retrofit" },
    ],
  },
  {
    label: "Web frontend",
    duration: 34,
    items: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "Vite", logo: "vitejs" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "HTML", logo: "html5" },
      { name: "CSS", logo: "css3" },
    ],
  },
  {
    label: "Backend",
    duration: 38,
    items: [
      { name: "Node.js", logo: "nodejs" },
      { name: "Express", logo: "express" },
      { name: "FastAPI", logo: "fastapi" },
      { name: "Flask", logo: "flask" },
      { name: "Laravel", logo: "laravel" },
      { name: "JWT Authentication", logo: "jwt" },
      { name: "REST API Design" },
    ],
  },
  {
    label: "Database & cloud",
    duration: 50,
    items: [
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "PostGIS" },
      { name: "MySQL", logo: "mysql" },
      { name: "SQLite", logo: "sqlite" },
      { name: "Firebase", logo: "firebase" },
      { name: "Firestore" },
      { name: "Supabase", logo: "supabase" },
      { name: "Google Cloud", logo: "googlecloud" },
      { name: "Microsoft Azure", logo: "azure" },
      { name: "Cloudflare", logo: "cloudflare" },
      { name: "Cloudflare Workers", logo: "cloudflareworkers" },
      { name: "Cloudflare Tunnel" },
    ],
  },
  {
    label: "Tools",
    duration: 50,
    items: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "Docker Compose", logo: "docker" },
      { name: "Nginx", logo: "nginx" },
      { name: "VS Code", logo: "vscode" },
      { name: "Android Studio", logo: "androidstudio" },
      { name: "Postman", logo: "postman" },
      { name: "Figma", logo: "figma" },
      { name: "Vercel", logo: "vercel" },
      { name: "NocoBase" },
      { name: "Google Colab", logo: "googlecolab" },
      { name: "Tailscale", logo: "tailscale" },
    ],
  },
  {
    label: "AI & data",
    duration: 56,
    items: [
      { name: "Gemini API", logo: "gemini" },
      { name: "YOLO", logo: "yolo" },
      { name: "Machine Learning" },
      { name: "Computer Vision" },
      { name: "Object Detection" },
      { name: "On-device ML" },
      { name: "OCR" },
      { name: "Generative AI" },
      { name: "LLM Integration" },
      { name: "Embeddings" },
      { name: "RAG" },
      { name: "Prompt Engineering" },
      { name: "Web Scraping" },
    ],
  },
];
