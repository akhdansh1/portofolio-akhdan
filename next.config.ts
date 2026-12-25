import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests" }] : []),
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      ],
    },
  ],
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
