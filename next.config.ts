import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Alamat lama. Pola tanpa titik supaya gambar di /proyek/*.webp tidak ikut dialihkan.
  redirects: async () => [{ source: "/proyek/:slug([a-z0-9-]+)", destination: "/projects/:slug", permanent: true }],
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
