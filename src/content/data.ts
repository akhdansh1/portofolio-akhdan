// Semua isi portofolio ada di sini. Ubah file ini, tampilan ikut berubah.

export const profil = {
  nama: "Akhdan Shalahudin",
  singkat: "I'm Akhdan Shalahudin, a mobile and AI software engineer based in Karawang, Indonesia. I also teach coding, from middle schoolers to corporate teams.",
  // Judul di tab browser dan hasil pencarian
  judul: "Akhdan Shalahudin | Mobile & AI Software Engineer, Indonesia",
  deskripsi: "Akhdan Shalahudin is a mobile and AI software engineer in Karawang, Indonesia. See his Android, web, and AI projects, experience, and certificates.",
  // Email dan WhatsApp diisi lewat environment variable, tidak ditulis di kode. Kosong = tombolnya tidak tampil.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  github: "https://github.com/akhdansh1",
  linkedin: "https://www.linkedin.com/in/akhdan-shalahudin-12232b271",
  instagram: "https://www.instagram.com/akhdansh_",
};

// Berkas ada di public/cv. Kalau CV berubah, timpa berkasnya dengan nama yang sama.
export const cv = [
  { bahasa: "English", kode: "EN", href: "/cv/Akhdan-Shalahudin-CV.pdf" },
  { bahasa: "Bahasa Indonesia", kode: "ID", href: "/cv/Akhdan-Shalahudin-CV-Indonesia.pdf" },
];

export const rintiskode = "https://rintiskode.id";

/** Alamat resmi situs, dipakai di sitemap, canonical, dan gambar pratinjau tautan. */
export const url = "https://akhdanshalahudin.my.id";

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
  // Gambar kecil di daftar tampil sebagai jendela aplikasi, bukan penuh satu kotak
  jendela?: boolean;
  // Tiga proyek andalan: tampil di HP besar halaman depan dan jadi studi kasus.
  utama?: boolean;
  // Kalimat pendek di bawah HP pada halaman depan
  status?: string;
  // Tiga hal yang paling penting dibaca recruiter
  sorot?: { angka: string; isi: string }[];
  // Ikut tampil di rintiskode, dengan teks bahasa Indonesia. Jangan isi untuk proyek yang menyebut kampus atau tempat kerja.
  rintiskode?: { kategori: string; ringkas: string };
};

// Isi mengikuti CV. Kalau CV berubah, ubah juga di sini.
export const proyek: Proyek[] = [
  {
    slug: "ai-kakao",
    nama: "AI Kakao",
    kategori: "Android app",
    waktu: "Apr – Dec 2026",
    peran: "PT Berau Coal × LP3B ITSB, 4-person team",
    ringkas: "A farm digitalization and cocoa disease diagnosis system for partner farmers: Android app, backend, and admin dashboard.",
    poin: [
      "Native Android app for partner farmers, with ID card registration (on-device OCR), SIDX code and PIN login, and farm maps drawn from survey polygons.",
      "Photos can be taken with no signal. The app checks that GPS is inside the farm boundary, then uploads automatically once the connection returns.",
      "The backend runs disease detection models on a GPU, with job queuing, BMKG weather data, and guidance on symptoms, prevention, and treatment.",
      "Connected to a NocoBase admin dashboard for applicant verification and farmer data sync.",
      "Managed server deployment and supported UAT sessions with the client team.",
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
      { src: "/proyek/aikakao-beranda.webp", alt: "AI Kakao home screen: weather, farm list with health status, and this week's photo summary" },
      { src: "/proyek/aikakao-mulai.webp", alt: "AI Kakao start screen with options to sign in or register with an ID card" },
    ],
    bentuk: "hp",
    catatan: "App screens show sample data.",
    latar: "#6E4BFF",
    utama: true,
    status: "Saved offline, sent once online",
    sorot: [
      { angka: "Offline", isi: "Farmers can take photos with no signal" },
      { angka: "OCR", isi: "ID card data is read on the phone at registration" },
      { angka: "4 people", isi: "One team, from the app to the server" },
    ],
  },
  {
    slug: "kakao-lens",
    nama: "Kakao Lens",
    kategori: "Android app",
    waktu: "2026",
    peran: "Capstone project, Software Engineer, 3-person team",
    ringkas: "An app that identifies cocoa diseases and pests from photos, right on the phone and with no internet.",
    poin: [
      "A YOLO26 model runs on the phone, so detection works without a network connection.",
      "Self-hosted sync server with Google Sign-In, so users can restore their data on a new phone.",
      "Measured with a built-in research mode: about 0.4 seconds per photo on a mid-range phone.",
      "Gave the same diagnosis for 29 of 30 photos after heavy JPEG compression.",
      "Prepared the Google Play release, including the privacy policy and developer account.",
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
      { src: "/proyek/kakaolens-beranda.webp", alt: "Kakao Lens home screen: farm weather and a summary of inspected fruit" },
      { src: "/proyek/kakaolens-perawatan.webp", alt: "Farm care log form in Kakao Lens" },
      { src: "/proyek/kakaolens-pembuka.webp", alt: "Kakao Lens splash screen" },
    ],
    bentuk: "hp",
    catatan: "App screens show sample data.",
    latar: "#3BE3FF",
    utama: true,
    status: "Diagnosis on the phone, no internet",
    sorot: [
      { angka: "0.4 sec", isi: "Approximate detection time per photo on a mid-range phone" },
      { angka: "29 of 30", isi: "Photos kept the same diagnosis after heavy compression" },
      { angka: "On-device", isi: "The YOLO26 model runs fully without internet" },
    ],
  },
  {
    slug: "siagamagma",
    nama: "SiagaMagma",
    kategori: "Android app",
    waktu: "Dec 2026",
    peran: "Team Lead, MAGMA API Hack 2026 (Badan Geologi, PVMBG)",
    ringkas: "Volcano, earthquake, and ground movement information in one app. Top 10 at MAGMA API Hack 2026.",
    poin: [
      "Shows volcano activity levels, earthquakes, ground movement, and hazard risk at the user's location from the MAGMA Indonesia Open API.",
      "OpenStreetMap maps and notifications when a volcano's status changes.",
      "A backend proxy that keeps API credentials on the server and rate-limits clients.",
      "Keeps serving the last known data when the source API is down.",
    ],
    stack: [
      { nama: "Kotlin", logo: "kotlin" },
      { nama: "Jetpack Compose", logo: "jetpackcompose" },
      { nama: "FastAPI", logo: "fastapi" },
      { nama: "Python", logo: "python" },
      { nama: "OpenStreetMap" },
    ],
    tautan: [
      { label: "Download APK", href: "https://github.com/akhdansh1/siagamagma/releases" },
      { label: "View code", href: "https://github.com/akhdansh1/siagamagma" },
    ],
    layar: [
      { src: "/proyek/siagamagma-beranda.webp", alt: "SiagaMagma home screen: nearest volcano and hazard zones at the user's location" },
      { src: "/proyek/siagamagma-daftar.webp", alt: "Volcano list labelled by activity level" },
      { src: "/proyek/siagamagma-detail.webp", alt: "Anak Krakatau detail screen with its status and official recommendations" },
      { src: "/proyek/siagamagma-gempa.webp", alt: "List of earthquake reports with magnitude and depth" },
    ],
    bentuk: "hp",
    latar: "#3BE3FF",
    catatan: "Screenshots use sample data. SiagaMagma is not an official PVMBG warning channel.",
    utama: true,
    status: "Alerts when volcano status changes",
    sorot: [
      { angka: "Top 10", isi: "MAGMA API Hack 2026, Badan Geologi" },
      { angka: "Team Lead", isi: "Led the team building the Android app and FastAPI backend" },
      { angka: "Fallback", isi: "Last known data stays available when the API is down" },
    ],
    rintiskode: { kategori: "Aplikasi Android", ringkas: "Info gunung api, gempa bumi, dan gerakan tanah dalam satu aplikasi. Masuk 10 besar MAGMA API Hack 2026." },
  },
  {
    slug: "rintiskode",
    nama: "rintiskode",
    kategori: "Web app",
    waktu: "Dec 2026",
    peran: "Founder and developer",
    ringkas: "A coding and AI learning platform with its own learning management system, built and run by me.",
    poin: [
      "Class registration, payment verification, and a dashboard for managing content.",
      "Lessons with quizzes, project submissions, and certificates that can be verified by QR code.",
      "Row-level security in PostgreSQL and rate limiting protect student data.",
      "An AI tutor and a site assistant run on Cloudflare Workers AI.",
    ],
    stack: [
      { nama: "Next.js", logo: "nextjs" },
      { nama: "TypeScript", logo: "typescript" },
      { nama: "PostgreSQL", logo: "postgresql" },
      { nama: "Cloudflare Workers", logo: "cloudflareworkers" },
      { nama: "React", logo: "react" },
      { nama: "Tailwind CSS", logo: "tailwindcss" },
    ],
    tautan: [{ label: "Visit website", href: rintiskode }],
    layar: [{ src: "/proyek/rintiskode-beranda.webp", alt: "rintiskode home page in Indonesian with a class search box, training and class buttons, and learning tip cards" }],
    jendela: true,
    bentuk: "desktop",
    latar: "#3BE3FF",
  },
  {
    slug: "skytrack",
    nama: "SkyTrack",
    kategori: "Mobile app",
    waktu: "Feb – Jul 2026",
    ringkas: "A weather app with 5-day forecasts, favorite cities, and a personal weather journal.",
    poin: [
      "Real-time weather from Open-Meteo based on the user's GPS location.",
      "5-day forecasts, city search, and a list of favorite cities.",
      "A personal weather journal with full create, edit, and delete.",
      "Sign-in and data storage with Firebase.",
      "Delivered over two prototype iterations and packaged as an APK with EAS Build.",
    ],
    stack: [
      { nama: "React Native", logo: "reactnative" },
      { nama: "Expo", logo: "expo" },
      { nama: "Firebase", logo: "firebase" },
      { nama: "Open-Meteo" },
    ],
    tautan: [{ label: "View code", href: "https://github.com/akhdansh1/skytrack" }],
    layar: [{ src: "/proyek/skytrack-beranda.webp", alt: "SkyTrack home screen: 32 degrees, humidity, wind, and a 5-day forecast" }],
    bentuk: "hp",
    latar: "#6E4BFF",
    rintiskode: { kategori: "Aplikasi mobile", ringkas: "Aplikasi cuaca dengan prakiraan 5 hari, kota favorit, dan jurnal cuaca pribadi." },
  },
  {
    slug: "t-connect",
    nama: "T-Connect",
    kategori: "Mobile app",
    waktu: "Sep – Dec 2025",
    peran: "PT Trisurya Solusindo Utama",
    ringkas: "A digital weighing scale app with ordinary, counting, and statistical modes.",
    poin: [
      "Connects to scales over USB OTG, Bluetooth, and serial communication.",
      "Stores weighing results on the phone with SQLite.",
      "Prints results in ESC/POS and TSPL formats.",
    ],
    stack: [
      { nama: "Flutter", logo: "flutter" },
      { nama: "Dart", logo: "dart" },
      { nama: "SQLite", logo: "sqlite" },
    ],
    tautan: [],
    layar: [{ src: "/proyek/tconnect-timbang.webp", alt: "T-Connect weighing screen with net weight, weight limits, and product data" }],
    bentuk: "hp",
    latar: "#8468FF",
  },
  {
    slug: "impact",
    nama: "IMPACT",
    kategori: "Web app",
    waktu: "Dec 2026",
    peran: "Freelance project, PT Indoprima Gemilang",
    ringkas: "An AI procurement catalog prototype for comparing past purchase, supplier, and market prices.",
    poin: [
      "Imports item data from Microsoft AX, with separate views for purchasing staff, internal requesters, and suppliers.",
      "A Python module collects marketplace product data daily and matches it to the catalog using Gemini embeddings and AI reranking.",
      "Brings together purchase history, supplier price updates, and an Excel price feed.",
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
    layar: [{ src: "/proyek/impact-katalog.webp", alt: "IMPACT catalog page with item search, category filters, and item cards showing the latest purchase price and supplier" }],
    catatan: "Screens show sample data.",
    jendela: true,
    bentuk: "desktop",
    latar: "#3BE3FF",
  },
  {
    slug: "orbit",
    nama: "ORBIT",
    kategori: "Web app",
    peran: "Indoprima Opportunity Engine",
    ringkas: "A platform that finds public tenders and matches them against a supplier's product catalog.",
    poin: [
      "Collects public tender listings automatically.",
      "Matches tender contents against the supplier's product catalog.",
      "Surfaces relevant bidding opportunities.",
    ],
    stack: [{ nama: "Supabase", logo: "supabase" }, { nama: "Web Scraping" }],
    tautan: [],
    layar: [{ src: "/proyek/orbit-dashboard.webp", alt: "ORBIT admin overview with tender counts, a priority action queue, and processing progress" }],
    catatan: "Screens show sample data.",
    jendela: true,
    bentuk: "desktop",
    latar: "#6E4BFF",
  },
  {
    slug: "suzys-kitchen-pos",
    nama: "Suzy's Kitchen POS",
    kategori: "Web app",
    ringkas: "A point-of-sale app for a food outlet that runs several brands at once.",
    poin: [
      "Cashier screen, shared menu variant categories, PIN login, and thermal receipt printing.",
      "Recipe-based cost of goods, production records, stock and stock counts, and purchase orders.",
      "Sales reports with profit and break-even analysis.",
      "AI reads GoFood and ShopeeFood order screenshots and matches each order to the right brand menu.",
    ],
    stack: [
      { nama: "Laravel", logo: "laravel" },
      { nama: "MySQL", logo: "mysql" },
      { nama: "Gemini", logo: "gemini" },
    ],
    tautan: [],
    layar: [{ src: "/proyek/pos-ringkasan.webp", alt: "POS dashboard with weekly sales, gross profit, food cost, and daily sales by channel" }],
    catatan: "Screens show sample data.",
    jendela: true,
    bentuk: "desktop",
    latar: "#8468FF",
  },
  {
    slug: "scholar-itsb",
    nama: "Scholar ITSB",
    kategori: "Web app",
    waktu: "Sep 2026",
    ringkas: "A directory of ITSB researchers and publications, with data collected from SINTA.",
    poin: [
      "A Python scraper collects researcher profiles and publications from SINTA. Repeated runs update records instead of duplicating them.",
      "REST API with search, filtering, and pagination.",
      "Researcher profiles, a publication catalog, and research-field filters.",
    ],
    stack: [
      { nama: "Python", logo: "python" },
      { nama: "FastAPI", logo: "fastapi" },
      { nama: "SQLite", logo: "sqlite" },
      { nama: "Next.js", logo: "nextjs" },
    ],
    tautan: [{ label: "View code", href: "https://github.com/akhdansh1/scholar-itsb" }],
    layar: [],
    bentuk: "desktop",
    latar: "#3BE3FF",
  },
  {
    slug: "dcn-itsb",
    nama: "DCN ITSB",
    kategori: "Web app",
    waktu: "Apr 2026",
    peran: "Dicoding Community Network ITSB",
    ringkas: "A community and learning platform: modules, events, a discussion forum, and member profiles.",
    poin: [
      "Learning modules, events, a discussion forum, and member profiles, secured with JWT login.",
      "Admin panel for managing members, modules, events, badges, and forum moderation.",
      "Containerized with Docker Compose behind an Nginx reverse proxy.",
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
    tautan: [{ label: "View code", href: "https://github.com/akhdansh1/dcn-itsb" }],
    layar: [],
    bentuk: "desktop",
    latar: "#6E4BFF",
  },
  {
    slug: "quiz-blast",
    nama: "Quiz Blast",
    kategori: "Web app",
    waktu: "Mar 2026",
    ringkas: "A live group quiz for webinars and classrooms, with a real-time leaderboard.",
    poin: [
      "Players join with a 6-character room code.",
      "Everyone answers at their own pace.",
      "The leaderboard syncs in real time across devices.",
    ],
    stack: [
      { nama: "React", logo: "react" },
      { nama: "Vite", logo: "vitejs" },
      { nama: "Firebase", logo: "firebase" },
      { nama: "Vercel", logo: "vercel" },
    ],
    tautan: [
      { label: "Open demo", href: "https://quiz-green-chi-64.vercel.app/" },
      { label: "View code", href: "https://github.com/akhdansh1/quiz-blast" },
    ],
    layar: [{ src: "/proyek/quizblast-awal.webp", alt: "Quiz Blast start page with options to host or join a game" }],
    bentuk: "desktop",
    latar: "#8468FF",
    rintiskode: { kategori: "Aplikasi web", ringkas: "Kuis bareng secara langsung buat webinar dan kelas, dengan papan skor real time." },
  },
];

export const perjalanan: { waktu: string; peran: string; tempat: string; poin: string[] }[] = [
  {
    waktu: "Apr – Dec 2026",
    peran: "Mobile Application Developer Intern",
    tempat: "PT Berau Coal, hybrid",
    poin: [
      "Developed AI Kakao in a 4-person team, covering the Android app, backend, and admin dashboard integration.",
      "Built offline photo capture with farm GPS checks and automatic background upload.",
      "Managed server deployment and UAT sessions, turning client feedback into features.",
    ],
  },
  {
    waktu: "Jul 2026 – Present",
    peran: "Master Teacher, Coding & AI",
    tempat: "Kalananti by Ruangguru, hybrid",
    poin: [
      "Teach MIT App Inventor to middle school students and Python with Google Colab to high school students.",
      "Guide students through hands-on practice, troubleshooting, and finishing their projects.",
    ],
  },
  {
    waktu: "Jul – Oct 2026",
    peran: "Facilitator, Google Skills Arcade 2026",
    tempat: "Google Cloud Skills Boost, remote",
    poin: [
      "Supported participants through Google Cloud learning paths, hands-on labs, and Arcade challenges.",
    ],
  },
  {
    waktu: "Sep – Dec 2025",
    peran: "Mobile Developer Intern",
    tempat: "PT Trisurya Solusindo Utama (T-Connect), on-site",
    poin: [
      "Built cross-platform apps with Flutter, clean architecture, and REST APIs.",
      "Worked with frontend and backend teams in an agile environment.",
    ],
  },
  {
    waktu: "Jul 2025 – Present",
    peran: "Corporate Trainer & Software Engineer",
    tempat: "Eduprima Education Group, freelance",
    poin: [
      "Deliver training on AI, generative AI, and prompt engineering, including a multi-session program for a corporate IT department.",
      "Develop and maintain applications for operational and educational needs.",
    ],
  },
  {
    waktu: "Jul 2024 – Jan 2025",
    peran: "Community Manager & Social Media Specialist Intern",
    tempat: "PT Renjana Sinergi Indonesia, remote",
    poin: [
      "Managed communities, events, and social media content, and adjusted strategy based on performance data.",
    ],
  },
];

export const pendidikan = [
  { waktu: "Sep 2023 – Present", nama: "Institut Teknologi Sains Bandung (ITSB)", isi: "Bachelor of Informatics, GPA 3.44 of 4.00" },
  { waktu: "Jul 2020 – May 2023", nama: "SMAN 1 Cikampek", isi: "Senior high school, final grade 90.73 of 100" },
];

export const bahasa = "Indonesian (native) and English (professional working proficiency)";

// Nama sertifikat ditulis sesuai aslinya, seperti di CV. `id: true` = namanya berbahasa Indonesia.
export const sertifikat: { nama: string; oleh: string; href?: string; id?: boolean }[] = [
  { nama: "ServiceNow App Developer", oleh: "SmartBridge Indonesia, Dec 2026" },
  { nama: "Oracle Certified Foundations Associate", oleh: "Oracle, Jun 2026", href: "https://drive.google.com/file/d/1-BILre_cifMZoif8paDHv6ECpca35EBz/view" },
  { nama: "Badan Ekraf Digital Talent 2026", oleh: "Dicoding Indonesia, May 2026" },
  { nama: "Google Cloud Big Data and Machine Learning Fundamentals", oleh: "Google, May 2026", href: "https://www.skills.google/public_profiles/3c46f686-730b-4bd7-9067-823509a9f726/badges/24578964" },
  { nama: "Spec-Driven Development dengan Kiro", id: true, oleh: "Dicoding Indonesia, Apr 2026", href: "https://www.dicoding.com/certificates/JMZVO3VY3XN9" },
  { nama: "Belajar Pengembangan Web Intermediate", id: true, oleh: "Dicoding Indonesia, Mar 2026", href: "https://www.dicoding.com/certificates/98XW0430LXM3" },
  { nama: "Belajar Machine Learning untuk Pemula", id: true, oleh: "Dicoding Indonesia, Feb 2026", href: "https://www.dicoding.com/certificates/2VX3580J3PYQ" },
  { nama: "Artificial Intelligence Technology and Applications", oleh: "Huawei ICT Academy, Feb 2026", href: "https://drive.google.com/file/d/149G3rjPnNgf5kzvK8ttgSeFmAbwW8-_0/view" },
  { nama: "Memulai Pemrograman dengan Kotlin", id: true, oleh: "Dicoding Indonesia, Jan 2026", href: "https://www.dicoding.com/certificates/GRX5J6D3KX0M" },
  { nama: "Membangun Aplikasi Gen AI dengan Microsoft Azure", id: true, oleh: "Dicoding Indonesia, Nov 2025", href: "https://www.dicoding.com/certificates/NVP7JWOOOXR0" },
  { nama: "Develop a RAG-Based Solution with Your Own Data Using Microsoft Foundry", oleh: "Microsoft Learn, Jun 2025", href: "https://learn.microsoft.com/id-id/users/akhdanshalahudin-6481/achievements/ye5ea9wr" },
  { nama: "Use Generative AI for Software Development", oleh: "IBM, Jun 2025", href: "https://drive.google.com/file/d/1rVEY-27D6reeMxwIolYnwLL4EyGDa0qU/view" },
  { nama: "Belajar Back-End Pemula dengan JavaScript", id: true, oleh: "Dicoding Indonesia, Apr 2025", href: "https://www.dicoding.com/certificates/KEXL7W6L4XG2" },
  { nama: "Google Play Academy Store Listing Certificate", oleh: "Google, Apr 2025", href: "https://www.credential.net/4ad398b8-9cb8-4504-8810-d6488d224399" },
  { nama: "Cloud Practitioner Essentials (AWS Cloud)", oleh: "Dicoding Indonesia, May 2024", href: "https://www.dicoding.com/certificates/2VX3RY4LVZYQ" },
];
export const semuaSertifikat = `${profil.linkedin}/details/certifications`;

export const penghargaan = [
  { nama: "Top 10, MAGMA API Hack 2026", oleh: "Badan Geologi, Ministry of Energy and Mineral Resources, Dec 2026" },
  { nama: "1st Place, Poster Design, The Forsma ITSB 2024", oleh: "BEM & KM ITSB, May 2024" },
  { nama: "Gold Medal, Biology, Indonesian Youth Science Olympiad 2024", oleh: "Divya Competition, Jul 2024" },
  { nama: "Gold Medal, Biology, National Academic Competition for Pancasila Day 2024", oleh: "Divya Competition, 2024" },
];

export const organisasi = [
  { nama: "Dicoding Community Network", oleh: "ITSB Community Lead and National Builder" },
  { nama: "Himpunan Mahasiswa Informatika (HMIF) ITSB", oleh: "Division Leader, Entrepreneurship" },
  { nama: "Senyum Anak Nusantara Chapter Karawang", oleh: "Public Relations" },
  { nama: "GEMA Event by FYP Media", oleh: "Logistics Division" },
  { nama: "Community member", oleh: "GDG Jakarta, GDG Cloud Jakarta, several GDG on Campus chapters, Google Maps Platform Innovators, Google Cloud & NVIDIA Community, and Novo Club Batch 3" },
];

/** Angka di bawah halaman depan. Semuanya dari CV. */
export const bukti = [
  { angka: "Top 10", isi: "at MAGMA API Hack 2026 by Badan Geologi", href: "/projects/siagamagma" },
  { angka: "0.4 sec", isi: "to detect cocoa disease in a photo, on the phone", href: "/projects/kakao-lens" },
  { angka: "12 projects", isi: "built across mobile, web, and AI", href: "/#projects" },
  { angka: "50+", isi: "certificates from Google, Oracle, Microsoft, and more", href: "/#certificates" },
];

export type StackItem = { name: string; logo?: string };
export type StackRow = { label: string; duration: number; items: StackItem[] };

// `logo` = nama file di public/logos (logo resmi). Tanpa `logo` = tampil sebagai chip teks,
// dipakai untuk konsep atau tools yang belum punya logo resmi di sini.
export const stack: StackRow[] = [
  {
    label: "Languages",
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
