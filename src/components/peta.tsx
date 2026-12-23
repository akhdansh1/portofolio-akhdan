import { jalur, rintiskode, type Jalur } from "@/content/data";
import { Kode } from "./dasar";

// Peta jalur di halaman depan. Titik temu (pil) berarti satu tempat dilewati dua jalur.
const REL: { j: Jalur; d: string; detik: number }[] = [
  { j: "web", d: "M78 226 H150 L306 70 H884 L1040 226 H1122", detik: 15 },
  { j: "mobile", d: "M78 238 H190 L248 180 H942 L1000 238 H1122", detik: 19 },
  { j: "ai", d: "M78 250 H190 L230 290 H960 L1000 250 H1122", detik: 17 },
  { j: "ngajar", d: "M78 262 H150 L288 400 H902 L1040 262 H1122", detik: 22 },
];

type Titik = { nama: string; x: number; y: number; y2?: number; j: Jalur; href: string; bawah?: boolean };
const TITIK: Titik[] = [
  { nama: "Quiz Blast", x: 430, y: 70, j: "web", href: "/proyek/quiz-blast" },
  { nama: "TalentFlow", x: 730, y: 70, j: "web", href: "/proyek/talentflow" },
  { nama: "SkyTrack", x: 390, y: 180, j: "mobile", href: "/proyek/skytrack" },
  { nama: "Berau Coal", x: 590, y: 180, y2: 290, j: "mobile", href: "/#perjalanan" },
  { nama: "SiagaMagma", x: 810, y: 180, j: "mobile", href: "/proyek/siagamagma" },
  { nama: "Eduprima", x: 430, y: 290, y2: 400, j: "ai", href: "/#perjalanan" },
  { nama: "Kalananti", x: 730, y: 400, j: "ngajar", href: "/#perjalanan" },
];

export function Peta() {
  return (
    <>
      <svg viewBox="0 0 1200 460" className="hidden h-auto w-full lg:block" role="group" aria-label="Peta jalur: Web, Mobile, AI, dan Ngajar bertemu di rintiskode">
        {REL.map((r, i) => (
          <path key={r.j} d={r.d} pathLength={1} fill="none" stroke={jalur[r.j].warna} strokeWidth={10} strokeLinejoin="round" className="rel" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
        {REL.map((r, i) => (
          <g key={r.j} aria-hidden="true">
            {[0, 0.5].map((f) => (
              <rect key={f} x={-17} y={-9} width={34} height={18} rx={6} fill="#fff" stroke="#14213D" strokeWidth={4} className="kereta" style={{ offsetPath: `path("${r.d}")`, animationDuration: `${r.detik}s`, animationDelay: `${-(f + i * 0.13) * r.detik}s` }} />
            ))}
          </g>
        ))}
        {REL.map((r, i) => {
          const y = [70, 180, 290, 400][i];
          return (
            <g key={r.j} aria-hidden="true">
              <circle cx={310} cy={y} r={19} fill={jalur[r.j].warna} stroke="#fff" strokeWidth={4} />
              <text x={310} y={y + 8} textAnchor="middle" fontSize={22} fontWeight={800} fill={jalur[r.j].teks}>{jalur[r.j].kode}</text>
            </g>
          );
        })}
        <rect x={62} y={210} width={32} height={68} rx={16} fill="#fff" stroke="#14213D" strokeWidth={6} />
        <text x={78} y={312} textAnchor="middle" fontSize={20} fontWeight={800} fill="#14213D">Mulai</text>
        {TITIK.map((t) => (
          <a key={t.nama} href={t.href} className="stasiun">
            <rect x={t.x - 62} y={t.y - 50} width={124} height={(t.y2 ?? t.y) - t.y + 68} fill="transparent" />
            {t.y2 ? (
              <rect className="pil" x={t.x - 13} y={t.y - 13} width={26} height={t.y2 - t.y + 26} rx={13} fill="#fff" stroke="#14213D" strokeWidth={6} />
            ) : (
              <circle cx={t.x} cy={t.y} r={12} fill="#fff" stroke="#14213D" strokeWidth={6} />
            )}
            <text x={t.x} y={t.y - 26} textAnchor="middle" fontSize={21} fontWeight={700} fill="#14213D">{t.nama}</text>
          </a>
        ))}
        <a href={rintiskode} className="stasiun">
          <rect x={1040} y={150} width={155} height={180} fill="transparent" />
          <rect className="pil" x={1106} y={210} width={32} height={68} rx={16} fill="#fff" stroke="#14213D" strokeWidth={6} />
          <text x={1122} y={312} textAnchor="middle" fontSize={22} fontWeight={800} fill="#14213D">rintiskode</text>
        </a>
      </svg>

      <ul className="m-0 flex list-none flex-col gap-7 p-0 lg:hidden">
        {REL.map((r, i) => (
          <li key={r.j} className="flex items-start gap-3">
            <Kode j={r.j} size={40} />
            <div className="min-w-0 flex-1">
              <div className="relative mt-[15px] h-2.5 overflow-x-clip rounded-full" style={{ background: jalur[r.j].warna }} aria-hidden="true">
                <span className="kereta-hp absolute -top-1 h-[18px] w-7 rounded-md border-[3px] border-ink bg-white" style={{ animationDuration: `${7 + i * 1.5}s` }} />
              </div>
              <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-5 p-0">
                {TITIK.filter((t) => t.j === r.j || (t.y2 && ((t.nama === "Berau Coal" && r.j === "ai") || (t.nama === "Eduprima" && r.j === "ngajar")))).map((t) => (
                  <li key={t.nama}>
                    <a href={t.href} className="inline-flex min-h-11 items-center font-bold underline decoration-line decoration-2 underline-offset-4">{t.nama}</a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
