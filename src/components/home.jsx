import { profile } from "../data/profile.js";

/** Tanda "+" tipis di sudut — aksen blueprint, murni dekoratif. */
function Crosshair({ className = "" }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute hidden lg:block ${className}`}>
      <span className="absolute left-0 top-[11.5px] h-[3px] w-[26px] bg-track" />
      <span className="absolute left-[11.5px] top-0 h-[26px] w-[3px] bg-track" />
    </span>
  );
}

export default function Home() {
  return (
    <section id="home" className="relative flex h-screen flex-col overflow-hidden bg-white">
      {/* pt 88 px di md+ = ruang navbar fixed 72 px + 16 px napas */}
      <div className="mx-auto grid w-full min-h-0 max-w-[1440px] flex-1 grid-rows-[auto_minmax(0,1fr)] gap-6 px-5 pb-[76px] pt-4 sm:px-6 md:content-center md:grid-rows-[auto_auto] md:gap-8 md:px-8 md:pb-[88px] md:pt-[88px] lg:grid-cols-[minmax(0,1fr)_minmax(0,44%)] lg:grid-rows-1 lg:items-stretch lg:gap-14 lg:px-14 lg:pb-[88px] lg:pt-[88px] xl:gap-20 xl:px-20">
        {/* ===== Kolom kiri: kutipan + CTA ===== */}
        <div className="hero-in-left relative z-10 flex min-h-0 flex-col justify-center gap-5 sm:gap-6">
          <div>
            <p className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-lemon" />
              <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:text-[11px]">
                Terbuka untuk magang — Junior Web Developer
              </span>
            </p>

            <h1 className="mt-3 font-semibold tracking-[-0.025em] text-[32px] leading-[1.05] sm:mt-4 sm:text-[44px] md:text-[50px] lg:mt-4 lg:text-[54px] xl:text-[68px]">
              <span className="block text-ink">Kesederhanaan</span>
              <span className="block text-cobalt">
                itu tidak biasa
                {/* pixel period: kotak kuning di baseline */}
                <span aria-hidden="true" className="ml-2 inline-block h-3 w-3 bg-lemon" />
              </span>
            </h1>
          </div>

          <p className="mt-1 max-w-[560px] text-[14px] leading-[1.55] text-muted sm:mt-2 sm:text-[15px] sm:leading-[1.6] xl:text-[17px]">
            Junior web developer asal Yogyakarta — fresh graduate S1 Sistem Informasi UNJAYA
            (IPK 3.88). Fokus front-end, REST API, dan integrasi AI.
          </p>

          <div>
            <div className="hero-in-up flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="/file/CV_Aldo_Syahputra.pdf"
                download
                className="inline-flex h-[44px] items-center gap-2 rounded-full bg-cobalt px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 lg:h-[50px] lg:px-7"
              >
                Unduh CV
                <span aria-hidden="true" className="text-[14px] leading-none">▸</span>
              </a>
              <a
                href="#contact"
                className="inline-flex h-[44px] items-center rounded-full border-[1.5px] border-ink px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-ink transition-colors duration-200 hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 lg:h-[50px] lg:px-7"
              >
                Hubungi Saya
              </a>
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted sm:mt-5">
              Yogyakarta, ID · SI UNJAYA 2026 · Terbuka magang
            </p>

            <p className="mt-4 hidden font-mono text-[10px] uppercase tracking-[0.1em] text-muted lg:block">
              Scroll ↓
            </p>
          </div>
        </div>

        {/* ===== Kolom kanan: panel foto dengan corner bracket ===== */}
        <div className="hero-in-right relative flex min-h-0 flex-col items-center justify-center lg:w-full lg:items-center">
          <div className="relative min-h-[110px] w-full flex-1 overflow-hidden bg-tint p-2.5 sm:max-w-[320px] md:aspect-[4/5] md:max-h-[440px] md:max-w-[352px] md:flex-none md:p-3 lg:max-h-[560px] lg:max-w-[416px] lg:flex-none">
            {/* Empat bracket sudut */}
            <span aria-hidden="true" className="absolute left-0 top-0 h-[30px] w-[30px] border-l-[3px] border-t-[3px] border-cobalt" />
            <span aria-hidden="true" className="absolute right-0 top-0 h-[30px] w-[30px] border-r-[3px] border-t-[3px] border-cobalt" />
            <span aria-hidden="true" className="absolute bottom-0 left-0 h-[30px] w-[30px] border-b-[3px] border-l-[3px] border-cobalt" />
            <span aria-hidden="true" className="absolute bottom-0 right-0 h-[30px] w-[30px] border-b-[3px] border-r-[3px] border-cobalt" />

            <img
              src="/img/gambaraldo.webp"
              alt={`Potret ${profile.name}`}
              className="h-full w-full object-cover object-[center_20%]"
              loading="eager"
              fetchPriority="high"
              width="576"
              height="636"
            />
          </div>
          <p className="mt-2 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            FIG. 01 — Potret, 2026
          </p>
        </div>
      </div>

      {/* Tanda "+" dekoratif (absolute, tidak memakan tinggi) */}
      <Crosshair className="left-[44%] top-[104px]" />
      <Crosshair className="bottom-[52px] left-8" />
    </section>
  );
}
