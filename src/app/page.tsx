import { Bidang, Hero, Kontak, Pencapaian, Perjalanan, ProyekSection, Stack, Tentang } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Bidang />
      <ProyekSection />
      <Tentang />
      <Perjalanan />
      <Pencapaian />
      <div className="h-16 sm:h-[104px]" />
      <Stack />
      <Kontak />
    </>
  );
}
