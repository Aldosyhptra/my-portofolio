import { motion } from 'framer-motion';
import { awards, iprAndCertifications, publications } from '../data/achievements.js';
import { sectionStagger, itemIn } from '../lib/motion.js';

// Pencapaian + publikasi (docs/T05-pencapaian.md).
// Baris 1: 3 kartu (2 penghargaan + hak cipta). Baris 2: publikasi cobalt (2/3) + sertifikasi BNSP (1/3).
const viewport = { once: true, amount: 0.15 };

function Bracket() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-0 h-[22px] w-[22px] border-l-2 border-t-2 border-cobalt"
    />
  );
}

function DocLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-auto inline-flex items-center gap-1 pt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-cobalt transition-colors duration-200 hover:text-deep"
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Achievements() {
  const [publication] = publications;
  const certification = iprAndCertifications.find((c) => c.title.startsWith('BNSP'));
  const copyright = iprAndCertifications.find((c) => c.title.startsWith('3 Surat'));
  const rows = [
    ...awards.map((a) => ({ kind: 'Penghargaan', ...a })),
    ...(copyright
      ? [
          {
            kind: 'Hak Cipta',
            title: copyright.title,
            note: copyright.detail,
            year: copyright.date,
            issuer: copyright.issuer,
            evidence: copyright.evidence,
          },
        ]
      : []),
  ];

  return (
    <motion.section
      id="pencapaian"
      className="bg-white"
      variants={sectionStagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 lg:py-20 xl:px-20">
        <motion.div variants={itemIn}>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="text-cobalt">03</span> / Pencapaian &amp; publikasi
          </p>
          <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[40px] lg:text-[44px]">
            Penghargaan &amp; publikasi.
          </h2>
        </motion.div>

        {/* ===== Baris 1: penghargaan + hak cipta ===== */}
        <motion.div variants={itemIn} className="mt-10 grid gap-4 md:grid-cols-3">
          {rows.map((row) => (
            <article
              key={row.title}
              className="relative flex min-h-[200px] flex-col border border-hair px-5 pb-5 pt-5 transition-colors duration-200 hover:border-cobalt/40 lg:min-h-[220px]"
            >
              <Bracket />
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{row.kind}</p>
              <h3 className="mt-3 text-[18px] font-semibold leading-snug text-ink">{row.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.5] text-muted">
                {row.project
                  ? `${row.project} — ${row.note}. ${row.year}, tim ${row.team} orang.`
                  : `${row.issuer}, ${row.year}. ${row.note}.`}
              </p>
              <DocLink href={row.evidence}>Dokumen</DocLink>
            </article>
          ))}
        </motion.div>

        {/* ===== Baris 2: publikasi + sertifikasi ===== */}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <motion.article
            variants={itemIn}
            className="flex flex-col bg-cobalt px-6 py-6 text-white lg:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/70">Publikasi</p>
              <span className="inline-flex h-[22px] shrink-0 items-center rounded-full bg-tint px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-cobalt">
                {publication.accreditation}
              </span>
            </div>
            <h3 className="mt-3 max-w-[580px] text-[17px] font-semibold leading-[1.3] sm:text-[19px]">
              {publication.title}
            </h3>
            <p className="mt-3 max-w-[600px] text-[13px] leading-[1.55] text-white/80">
              {publication.description}
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-white/70">
              {publication.authors.join(' · ')}
            </p>
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-lemon transition-colors duration-200 hover:text-white"
            >
              Baca publikasi <span aria-hidden="true">↗</span>
            </a>
          </motion.article>

          <motion.article
            variants={itemIn}
            className="relative flex flex-col border border-hair px-5 pb-5 pt-5"
          >
            <Bracket />
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Sertifikasi</p>
            <h3 className="mt-3 text-[18px] font-semibold leading-snug text-ink">{certification.title}</h3>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-cobalt">
              {certification.date}
            </p>
            <p className="mt-3 text-[13px] leading-[1.5] text-muted">{certification.detail}</p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
              {certification.issuer}
            </p>
            <DocLink href={certification.evidence}>Dokumen tersedia</DocLink>
          </motion.article>
        </div>
      </div>
    </motion.section>
  );
}
