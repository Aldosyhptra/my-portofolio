import { motion } from 'framer-motion';
import { coreStack, skillGroups } from '../data/skills.js';
import { sectionStagger, groupStagger, itemIn } from '../lib/motion.js';

// Tentang + stack (docs/T03-tentang-skills.md).
// Grup "Front-End (Sedang Diperdalam)" digabung ke Front-End sesuai desain final,
// label "AI dan Riset"/"Tools" diselaraskan ke "AI & Riset"/"Tools & Deployment".
const GROUP_ORDER = ['Front-End', 'Back-End', 'Database', 'AI & Riset', 'Tools & Deployment', 'Bahasa'];
const GROUP_LABEL = {
  'Front-End': 'Front-End',
  'Back-End': 'Back-End',
  Database: 'Database',
  'AI dan Riset': 'AI & Riset',
  Tools: 'Tools & Deployment',
  Bahasa: 'Bahasa',
};

const groups = (() => {
  const merged = new Map();
  for (const group of skillGroups) {
    const label = GROUP_LABEL[group.label] ?? group.label.split(' (')[0];
    merged.set(label, [...(merged.get(label) ?? []), ...group.items]);
  }
  return GROUP_ORDER.filter((label) => merged.has(label)).map((label) => ({
    label,
    items: merged.get(label),
  }));
})();

// Motion: section fade+y (1 lapis) → kolom/kartu/kelompok stagger (2 lapis) → pill tanpa animasi
// sendiri (33 item; hanya hover) supaya tidak ramai.
const viewport = { once: true, amount: 0.15 };

function Pill({ children }) {
  return (
    <span className="inline-flex h-[26px] items-center justify-center rounded-full bg-tint px-2.5 text-center font-mono text-[10px] font-semibold leading-none text-cobalt transition-colors duration-200 hover:bg-soft hover:text-deep">
      {children}
    </span>
  );
}

export default function About() {
  return (
    <motion.section
      id="about"
      className="bg-white"
      variants={sectionStagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 lg:py-20 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,540px)_minmax(0,1fr)] lg:gap-20">
          {/* ===== Kiri: narasi + pendidikan ===== */}
          <motion.div variants={itemIn}>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              <span className="text-cobalt">01</span> / Tentang
            </p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[40px] lg:text-[44px]">
              Di balik layar.
            </h2>

            <p className="mt-6 text-[15px] leading-[1.6] text-muted sm:text-[16px]">
              Junior web developer dan fresh graduate S1 Sistem Informasi UNJAYA — fokus pada
              pengembangan front-end web, REST API, serta integrasi AI. Ikut mengerjakan aplikasi
              end-to-end secara kolaboratif, dari pipeline backend sampai antarmuka responsif.
            </p>
            <p className="mt-4 text-[15px] leading-[1.6] text-muted sm:text-[16px]">
              Menulis HTML, CSS, JavaScript, Laravel Blade, dan Jinja untuk antarmuka, ikut
              mengerjakan back-end dengan Flask dan Laravel. Sedang memperdalam React dan Next.js.
            </p>

            {/* Pendidikan */}
            <div className="mt-8 border-y border-hair py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Pendidikan</p>
              <p className="mt-2 text-[14px] font-semibold leading-snug text-ink">
                Universitas Jenderal Achmad Yani
              </p>
              <p className="mt-1 font-mono text-[11px] leading-relaxed tracking-[0.02em] text-muted">
                S1 Sistem Informasi · Sep 2022 – Okt 2026 · IPK 3.88 / 4.00
              </p>
            </div>

            <div className="mt-4 space-y-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              <p>▸ Yogyakarta, Indonesia · Sarjana SI 2026</p>
              <p className="text-cobalt">▸ Terbuka magang / posisi junior</p>
            </div>
          </motion.div>

          {/* ===== Kanan: stack utama + kelompok skill ===== */}
          <motion.div variants={itemIn}>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Stack utama</p>
            <motion.div variants={groupStagger} className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {coreStack.map(({ item, evidence }) => (
                <motion.div
                  key={item}
                  variants={itemIn}
                  // Tailwind 4 memakai properti `translate`, jadi hover aman dari animasi framer (transform/opacity).
                  className="flex h-[64px] flex-col justify-center rounded-md bg-tint px-4 transition-[translate,background-color] duration-200 hover:-translate-y-[3px] hover:bg-soft/40"
                >
                  <p className="font-mono text-[11px] font-semibold leading-none text-ink">{item}</p>
                  <p className="mt-1.5 truncate text-[10px] leading-none text-muted">{evidence}</p>
                </motion.div>
              ))}
            </motion.div>

            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              Kelompok skill
            </p>
            <motion.div
              variants={groupStagger}
              className="mt-3 grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {groups.map((group) => (
                <motion.div key={group.label} variants={itemIn}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                    {group.label}
                  </p>
                  <div className="mt-2 flex max-w-[300px] flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Pill key={item}>{item}</Pill>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
