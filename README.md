# Portofolio Akhdan Shalahudin

Next.js 16, React 19, Tailwind CSS 4. Semua halaman statis.

```bash
npm install
npm run dev
```

## Mengubah isi
Semua teks dan data ada di `src/content/data.ts`: proyek, perjalanan, keahlian, sertifikat, dan kontak.
Tambah proyek: isi satu objek di `proyek`, lalu simpan gambarnya di `public/proyek`.
Titik di peta halaman depan diatur di `src/components/peta.tsx`.

## Terhubung ke rintiskode
`/proyek.json` berisi daftar proyek dan dibaca rintiskode untuk bagian "Yang pernah dibangun".
Di Vercel rintiskode, isi `PORTFOLIO_URL` dengan alamat situs ini, lalu Redeploy.

## Deploy
Import repo ini di Vercel. Environment variable (opsional) ada di `.env.example`.

## Kredit
Logo tools dari Devicon (MIT) dan Simple Icons (CC0). Logo LinkedIn dari Font Awesome Free (CC BY 4.0). Font Overpass (OFL).
