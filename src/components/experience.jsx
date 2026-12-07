import { motion } from 'framer-motion';
import { experiences } from '../data/experience.js';
import { sectionStagger, itemIn } from '../lib/motion.js';

// Pengalaman kerja (docs/T04-pengalaman.md): garis waktu vertikal di kiri,
// blok status "open to work" di kanan. Latar tint supaya beda dari section putih.
const viewport = { once: true, amount: 0.2 };

export default function Experience() {
  return (
    <motion.section
      id="pengalaman"
      className="bg-tint"
      variants={sectionStagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 lg:py-20 xl:px-20">
        <motion.div variants={itemIn}>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="text-cobalt">02</span> / Pengalaman
          </p>
          <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[40px] lg:text-[44px]">
            Jejak kerja.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:gap-20">
          {/* ===== Garis waktu ===== */}
          <div className="relative border-l border-hair pl-7 md:pl-9">
            {experiences.map((exp, i) => (
              <motion.article
                key={exp.company}
                variants={itemIn}
                className={i === 0 ? '' : 'mt-10 pt-10 border-t border-hair/70'}
              >
                <p className="relative font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {/* Penanda pada garis: cobalt untuk entri terbaru */}
                  <span
                    aria-hidden="true"
                    className={
                      'absolute -left-[33px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 md:-left-[41px] ' +
                      (i === 0 ? 'bg-cobalt' : 'bg-[#AAB6D6]')
                    }
                  />
                  {exp.period}
                </p>
                <h3 className="mt-2 text-[19px] font-semibold leading-snug text-ink sm:text-[22px]">
                  {exp.role} <span className="font-normal text-muted">({exp.type})</span> — {exp.company}
                </h3>
                <p className="mt-2 max-w-[780px] text-[15px] leading-[1.5] text-muted">
                  {exp.description}
                </p>

                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-cobalt">
                  {exp.tags.join(' · ')}
                </p>
                {exp.note && (
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                    {exp.note}
                  </p>
                )}
              </motion.article>
            ))}
          </div>

          {/* ===== Status sekarang ===== */}
          <motion.aside variants={itemIn} className="lg:pt-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Sekarang:</p>
            <p className="mt-2 font-mono text-[22px] font-semibold uppercase tracking-[0.04em] text-cobalt">
              Open to work
            </p>
            <p className="mt-2 text-[15px] leading-[1.5] text-muted">Magang / posisi junior.</p>
            <div className="mt-6 h-px w-16 bg-cobalt" />
            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted">
              2 pengalaman · 1 magang industri · 1 freelance
            </p>
          </motion.aside>
        </div>
      </div>
    </motion.section>
  );
}
