import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Alamat lama. Pola tanpa titik supaya gambar di /proyek/*.webp tidak ikut dialihkan.
  redirects: async () => [
    // Alamat vercel.app lama ke domain sendiri. Sengaja sementara (307) supaya bisa dibatalkan kalau domainnya bermasalah.
    {
      source: "/:path*",
      has: [{ type: "host", value: "portofolio-akhdan-shalahudin.vercel.app" }],
      destination: "https://akhdanshalahudin.my.id/:path*",
      permanent: false,
    },
    { source: "/proyek/:slug([a-z0-9-]+)", destination: "/projects/:slug", permanent: true },
  ],
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
