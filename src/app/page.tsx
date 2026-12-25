import type { Metadata } from "next";
import { Bukti, Hero, Kontak, Pencapaian, Perjalanan, ProyekSection, Stack, Tentang } from "@/components/sections";
import { DataTerstruktur, dataBeranda } from "@/components/seo";
import { profil } from "@/content/data";
import { pratinjau } from "@/lib/og";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  ...pratinjau(profil.judul, profil.deskripsi, "/", "home", "Akhdan Shalahudin, mobile and AI software engineer"),
};

export default function Home() {
  return (
    <>
      <DataTerstruktur data={dataBeranda} />
      <Hero />
      <Bukti />
      <ProyekSection />
      <Perjalanan />
      <Tentang />
      <Stack />
      <Pencapaian />
      <Kontak />
    </>
  );
}
