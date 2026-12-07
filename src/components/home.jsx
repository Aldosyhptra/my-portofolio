import { profile } from '../data/profile.js';

// Hero dua kolom: kutipan di kiri, panel foto teknis di kanan (docs/T02-hero.md).
// Animasi masuk memakai CSS (.hero-in-*) supaya elemen LCP tampil sebelum React jalan.

// Tanda "+" dekoratif (crosshair blueprint) — dua garis tipis bersilang.
function Crosshair({ className = '' }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute hidden lg:block ${className}`}>
      <span className="absolute left-0 top-[11.5px] h-[3px] w-[26px] bg-track" />
      <span className="absolute left-[11.5px] top-0 h-[26px] w-[3px] bg-track" />
    </span>
  );
}

export default function Home() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      {/* ===== Kolom kiri: kutipan + CTA ===== */}
      <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-6 pb-16 pt-14 md:px-10 lg:grid-cols-[minmax(0,1fr)_600px] lg:gap-16 lg:pb-8 lg:pt-16 xl:px-20">
        <div className="hero-in-left relative z-10">
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-lemon" />
            <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:text-[11px]">
              Terbuka untuk magang — Junior Web Developer
            </span>
          </p>

          <h1 className="mt-7 font-semibold tracking-[-0.025em] text-[42px] leading-[1.06] sm:text-[56px] xl:text-[72px]">
            <span className="block text-ink">Kesederhanaan</span>
            <span className="block text-cobalt">
              itu tidak biasa
              {/* pixel period: kotak kuning di baseline */}
              <span aria-hidden="true" className="ml-2 inline-block h-3 w-3 bg-lemon" />
            </span>
          </h1>

          <p className="mt-7 max-w-[560px] text-[16px] leading-[1.6] text-muted xl:text-[18px]">
            Junior web developer asal Yogyakarta — fresh graduate S1 Sistem Informasi UNJAYA
            (IPK 3.88). Fokus front-end, REST API, dan integrasi AI.
          </p>

          <div className="hero-in-up mt-9 flex flex-wrap items-center gap-4">
            <a
              href="/file/CV_Aldo_Syahputra.pdf"
              download
              className="inline-flex h-[52px] items-center gap-2 rounded-full bg-cobalt px-7 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
            >
              Unduh CV
              <span aria-hidden="true" className="text-[14px] leading-none">▸</span>
            </a>
            <a
              href="#contact"
              className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-ink px-7 text-[12px] font-bold uppercase tracking-[0.06em] text-ink transition-colors duration-200 hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              Hubungi Saya
            </a>
          </div>

          <p className="mt-11 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted">
            Yogyakarta, ID · SI UNJAYA 2026 · Terbuka magang
          </p>
        </div>

        {/* ===== Kolom kanan: panel foto dengan corner bracket ===== */}
        <div className="hero-in-right relative mx-auto w-full max-w-[600px] lg:mx-0 lg:justify-self-end">
          <div className="relative h-[380px] bg-tint p-3 sm:h-[520px] lg:h-[600px]">
            {/* Empat bracket sudut 30 px */}
            <span aria-hidden="true" className="absolute left-0 top-0 h-[30px] w-[30px] border-l-[3px] border-t-[3px] border-cobalt" />
            <span aria-hidden="true" className="absolute right-0 top-0 h-[30px] w-[30px] border-r-[3px] border-t-[3px] border-cobalt" />
            <span aria-hidden="true" className="absolute bottom-0 left-0 h-[30px] w-[30px] border-b-[3px] border-l-[3px] border-cobalt" />
            <span aria-hidden="true" className="absolute bottom-0 right-0 h-[30px] w-[30px] border-b-[3px] border-r-[3px] border-cobalt" />

            <img
              src="/img/gambaraldo.webp"
              alt={`Potret ${profile.name}`}
              className="h-full w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
              width="576"
              height="636"
            />
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            FIG. 01 — Potret, 2026
          </p>
        </div>
      </div>

      {/* Tanda "+" dekoratif + petunjuk scroll */}
      <Crosshair className="left-[46%] top-[118px]" />
      <Crosshair className="bottom-[64px] left-8" />
      <div className="mx-auto hidden max-w-[1440px] px-20 pb-6 lg:block">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Scroll ↓</p>
      </div>
    </section>
  );
}
