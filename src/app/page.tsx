import type { Metadata } from "next";
import { Bukti, Hero, Kontak, Pencapaian, Perjalanan, ProyekSection, Stack, Tentang } from "@/components/sections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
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
