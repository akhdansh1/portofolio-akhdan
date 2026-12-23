import Link from "next/link";
import { wrap } from "@/components/sections";

export default function NotFound() {
  return (
    <div className="bg-vio text-white">
      <div className={`${wrap} flex flex-col items-start gap-6 pt-12 pb-28`}>
        <h1 className="font-display m-0 text-[clamp(40px,7vw,84px)] leading-[0.96] font-extrabold">Halamannya nggak ketemu.</h1>
        <p className="m-0 text-xl">Mungkin alamatnya salah ketik atau sudah dipindah.</p>
        <Link href="/" className="rounded-2xl bg-cy px-7 py-[18px] text-lg font-bold text-ink">Balik ke depan</Link>
      </div>
    </div>
  );
}
