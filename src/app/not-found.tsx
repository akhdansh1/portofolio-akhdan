import Link from "next/link";
import { wrap } from "@/components/dasar";

export default function NotFound() {
  return (
    <div className={`${wrap} py-28`}>
      <h1 className="m-0 text-[clamp(40px,7vw,76px)]">Halaman ini nggak ada di peta.</h1>
      <p className="mt-5 text-xl">Mungkin alamatnya salah ketik atau sudah dipindah.</p>
      <Link href="/" className="tombol mt-6 bg-ink text-white">Balik ke depan</Link>
    </div>
  );
}
