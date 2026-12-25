import Link from "next/link";
import { Maskot } from "@/components/maskot";
import { wrap } from "@/components/sections";

export default function NotFound() {
  return (
    <div className="overflow-hidden bg-vio text-white">
      <div className={`${wrap} grid items-end gap-x-10 gap-y-8 pt-12 lg:grid-cols-[minmax(0,1fr)_auto]`}>
        <div className="flex flex-col items-start gap-6 lg:pb-28">
        <h1 className="font-display m-0 text-[clamp(40px,7vw,84px)] leading-[0.96] font-extrabold">Page not found.</h1>
        <p className="m-0 text-xl">The address may be mistyped, or the page has moved.</p>
        <Link href="/" className="rounded-2xl bg-cy px-7 py-[18px] text-lg font-bold text-ink">Back to home</Link>
        </div>
        <Maskot alat="kaca" suasana="sedih" ucapan={["Hmm, not here either.", "Let's go home."]} className="justify-end lg:w-[260px]" />
      </div>
    </div>
  );
}
