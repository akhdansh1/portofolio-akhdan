// Semua isi portofolio ada di sini. Ubah file ini, tampilan ikut berubah.

export const profil = {
  nama: "Akhdan Shalahudin",
  singkat: "Aku Akhdan, software developer. Sehari-hari bikin aplikasi mobile, web, dan AI, plus ngajar coding.",
  deskripsi: "Portofolio Akhdan Shalahudin, software developer dan pengajar: aplikasi mobile, web, dan AI.",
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
  ringkas: string;
  cerita: string[];
  fitur: string[];
  stack: { nama: string; logo?: string }[];
  tautan: { label: string; href: string }[];
  layar: Layar[];
  bentuk: "hp" | "desktop";
  latar: string;
  catatan?: string;
};

export const proyek: Proyek[] = [
  {
    slug: "siagamagma",
    nama: "SiagaMagma",
    kategori: "Aplikasi Android",
    ringkas: "Info gunung api, gempa bumi, dan gerakan tanah dalam satu aplikasi. Masuk 10 besar MAGMA API Hack 2026.",
    cerita: [
      "Data kebencanaan geologi di Indonesia lengkap, tapi orang awam butuh jawaban cepat: gunung apa yang paling dekat, statusnya apa, dan apakah lokasiku rawan.",
      "SiagaMagma menjawab itu dari halaman pertama. Datanya dari MAGMA Indonesia, dan teks status serta rekomendasi resmi ditampilkan apa adanya. Aku ketua tim dan pegang aplikasi Android-nya, bareng satu rekan yang pegang backend.",
    ],
    fitur: [
      "Gunung api terdekat dan zona rawan bencana di lokasi pengguna",
      "Daftar gunung api dengan pencarian dan filter tingkat aktivitas",
      "Rekomendasi resmi, kajian gempa bumi, dan tanggapan gerakan tanah",
      "Peta sebaran dan notifikasi saat status gunung berubah",
    ],
    stack: [
      { nama: "Kotlin", logo: "kotlin" },
      { nama: "Jetpack Compose", logo: "jetpackcompose" },
      { nama: "FastAPI", logo: "fastapi" },
      { nama: "Python", logo: "python" },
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
  },
  {
    slug: "skytrack",
    nama: "SkyTrack",
    kategori: "Aplikasi mobile",
    ringkas: "Aplikasi cuaca dengan prakiraan 5 hari, kota favorit, dan jurnal cuaca pribadi.",
    cerita: [
      "Kebanyakan aplikasi cuaca cuma dibuka sebentar lalu ditutup. SkyTrack menambahkan jurnal, jadi pengguna bisa mencatat suasana hari itu bareng kondisi cuacanya.",
    ],
    fitur: [
      "Cuaca sesuai lokasi pengguna dan prakiraan 5 hari",
      "Cari kota dan simpan yang sering dicek",
      "Jurnal cuaca yang tersimpan di akun",
      "Masuk dengan email atau akun Google",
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
  },
  {
    slug: "talentflow",
    nama: "TalentFlow",
    kategori: "Aplikasi web",
    ringkas: "Prototipe perencanaan tenaga kerja buat tim HR: lihat kekurangan orang per divisi dan coba skenario rekrutmen.",
    cerita: [
      "Rencana rekrutmen sering tercecer di banyak spreadsheet. TalentFlow menyatukannya: data karyawan, kebutuhan tiap divisi, sampai persetujuan.",
      "Bagian favoritku simulasi skenario. Geser target pertumbuhan, dan perkiraan jumlah rekrutmen serta biayanya langsung ikut berubah.",
    ],
    fitur: [
      "Data karyawan lengkap dengan keahlian dan filter",
      "Grafik kekurangan tenaga kerja per divisi",
      "Simulasi skenario pertumbuhan dan anggaran",
      "Hak akses berbeda untuk admin, HR, manajer, dan karyawan",
    ],
    stack: [
      { nama: "React", logo: "react" },
      { nama: "TypeScript", logo: "typescript" },
      { nama: "Tailwind CSS", logo: "tailwindcss" },
      { nama: "Firebase", logo: "firebase" },
    ],
    tautan: [
      { label: "Buka demo", href: "https://talentflow-11ace.web.app" },
      { label: "Lihat kode", href: "https://github.com/akhdansh1/talentflow" },
    ],
    layar: [
      { src: "/proyek/talentflow-gap.webp", alt: "Halaman Gap Analysis TalentFlow dengan grafik kebutuhan karyawan per divisi" },
      { src: "/proyek/talentflow-skenario.webp", alt: "Halaman simulasi skenario TalentFlow dengan pengatur target pertumbuhan" },
      { src: "/proyek/talentflow-karyawan.webp", alt: "Halaman data karyawan TalentFlow berisi keahlian dan masa kerja" },
    ],
    bentuk: "desktop",
    latar: "#8468FF",
    catatan: "Semua angka dan nama di tangkapan layar adalah data contoh.",
  },
  {
    slug: "quiz-blast",
    nama: "Quiz Blast",
    kategori: "Aplikasi web",
    ringkas: "Kuis bareng secara langsung lewat kode ruangan, dengan papan skor yang bergerak real time.",
    cerita: [
      "Dibuat buat kelas dan webinar yang butuh kuis cepat. Pembawa acara bikin ruangan, peserta masuk pakai kode 6 karakter, lalu semua main dari HP masing-masing.",
    ],
    fitur: [
      "Ruangan dengan kode 6 karakter atau tautan langsung",
      "Peserta menjawab sesuai kecepatan masing-masing",
      "Papan skor yang ikut berubah saat peserta menjawab",
      "Pilihan topik soal, dari JavaScript sampai pengetahuan umum",
    ],
    stack: [
      { nama: "React", logo: "react" },
      { nama: "Vite", logo: "vitejs" },
      { nama: "Firebase", logo: "firebase" },
      { nama: "Tailwind CSS", logo: "tailwindcss" },
    ],
    tautan: [
      { label: "Buka demo", href: "https://quiz-green-chi-64.vercel.app/" },
      { label: "Lihat kode", href: "https://github.com/akhdansh1/quiz-blast" },
    ],
    layar: [{ src: "/proyek/quizblast-awal.webp", alt: "Halaman awal Quiz Blast dengan pilihan jadi pembawa acara atau peserta" }],
    bentuk: "desktop",
    latar: "#3BE3FF",
  },
];

export const perjalanan: { waktu: string; peran: string; tempat: string; isi: string }[] = [
  {
    waktu: "Jul 2026 – sekarang",
    peran: "Master Teacher Coding & AI",
    tempat: "Kalananti by Ruangguru, freelance",
    isi: "Ngajar MIT App Inventor buat anak SMP dan Python buat anak SMA.",
  },
  {
    waktu: "Apr – Des 2026",
    peran: "Mobile Developer, magang",
    tempat: "Berau Coal",
    isi: "Bikin aplikasi Android untuk mengenali penyakit tanaman kakao dari foto.",
  },
  {
    waktu: "Sep – Des 2025",
    peran: "Mobile Developer, magang",
    tempat: "PT Trisurya Solusindo Utama (T-Connect)",
    isi: "Bikin aplikasi timbangan digital yang tersambung ke perangkat IoT.",
  },
  {
    waktu: "Jul 2025 – sekarang",
    peran: "Corporate Trainer & Software Engineer",
    tempat: "Eduprima Education Group, freelance",
    isi: "Ngasih training AI buat tim perusahaan dan menyusun materinya.",
  },
  {
    waktu: "Jul 2024 – sekarang",
    peran: "Junior Software Engineer",
    tempat: "Google for Developers",
    isi: "Ikut mengembangkan proyek web dan mobile di program Google for Developers.",
  },
  {
    waktu: "Jul 2024 – Jan 2025",
    peran: "Community Manager, magang",
    tempat: "PT Renjana Sinergi Indonesia",
    isi: "Mengelola komunitas online dan media sosial.",
  },
  {
    waktu: "2023 – sekarang",
    peran: "Informatika",
    tempat: "Institut Teknologi Sains Bandung (ITSB)",
    isi: "Belajar rekayasa perangkat lunak dan AI, sambil aktif di komunitas kampus.",
  },
];

export const sertifikat = [
  { nama: "Oracle Certified Foundations Associate", oleh: "Oracle, Jun 2026", href: "https://drive.google.com/file/d/1-BILre_cifMZoif8paDHv6ECpca35EBz/view" },
  { nama: "Data Science dengan Microsoft Fabric dan Gen AI dengan Azure", oleh: "Microsoft Elevate, Jun 2026", href: "https://www.dicoding.com/elevate/certificates/PRESE4UNL8" },
  { nama: "Google Cloud Big Data and Machine Learning Fundamentals", oleh: "Google, Mei 2026", href: "https://www.skills.google/public_profiles/3c46f686-730b-4bd7-9067-823509a9f726/badges/24578964" },
  { nama: "Spec-Driven Development dengan Kiro", oleh: "Dicoding, Apr 2026", href: "https://www.dicoding.com/certificates/JMZVO3VY3XN9" },
];

export const penghargaan = [
  { nama: "10 besar MAGMA API Hack 2026", oleh: "Badan Geologi, Kementerian ESDM" },
  { nama: "Juara 1 desain poster The Forsma 2024", oleh: "BEM & KM ITSB" },
  { nama: "Medali emas Biologi, Indonesian Youth Science Olympiad 2024", oleh: "Divya Competition" },
];

export const komunitas = [
  { nama: "Dicoding Community Network", oleh: "Community Lead ITSB" },
  { nama: "Himpunan Mahasiswa Informatika ITSB", oleh: "Ketua Divisi Kewirausahaan" },
  { nama: "GDG Jakarta", oleh: "Anggota" },
];

export const bidang = [
  { judul: "Mobile", isi: "Aplikasi Android native dengan Kotlin, atau lintas platform dengan React Native dan Flutter.", tone: "lilac" },
  { judul: "Web", isi: "Website dan sistem digital, dari tampilan sampai API dan database.", tone: "cyan" },
  { judul: "AI", isi: "Deteksi objek dari foto, model yang jalan di HP, dan fitur AI di dalam aplikasi.", tone: "ink" },
] as const;

export const heroChips = [
  { logo: "kotlin", name: "Kotlin" },
  { logo: "flutter", name: "Flutter" },
  { logo: "react", name: "React" },
  { logo: "laravel", name: "Laravel" },
  { logo: "python", name: "Python" },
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
