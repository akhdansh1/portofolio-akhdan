# Akhdan Shalahudin, portfolio

Isi situs berbahasa Inggris, komentar kode berbahasa Indonesia.

Next.js 16, React 19, Tailwind CSS 4. Semua halaman statis.

```bash
npm install
npm run dev
```

## Mengubah isi
Semua teks dan data ada di `src/content/data.ts`: proyek, perjalanan, stack, sertifikat, dan kontak.
Isinya mengikuti CV. Tambah proyek: isi satu objek di `proyek`, lalu simpan gambarnya di `public/proyek`.
Tampilannya sengaja disamakan dengan rintiskode (warna, font, kartu, animasi) di `globals.css` dan `sections.tsx`.

## Terhubung ke rintiskode
`/proyek.json` berisi proyek yang punya `rintiskode` (teks bahasa Indonesia) dan dibaca rintiskode untuk bagian "Yang pernah dibangun".
Di Vercel rintiskode, isi `PORTFOLIO_URL` dengan alamat situs ini, lalu Redeploy.

## Deploy
Import repo ini di Vercel. Environment variable (opsional) ada di `.env.example`.

## Kredit
Logo tools dari Devicon (MIT) dan Simple Icons (CC0). Logo LinkedIn dari Font Awesome Free (CC BY 4.0). Font Bricolage Grotesque dan Plus Jakarta Sans (OFL).
