import { motion } from 'framer-motion';
import { projects } from '../data/projects.js';
import { sectionStagger, groupStagger, itemIn } from '../lib/motion.js';

// Proyek (docs/T06-proyek.md): 9 kartu unggulan urut tanggal terbaru + 6 proyek pendukung.
// Semua tautan berasal dari projects.js — tidak ada URL karangan.
const viewport = { once: true, amount: 0.1 };
const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
const others = projects.filter((p) => !p.featured).sort((a, b) => a.order - b.order);
const GITHUB = 'https://github.com/Aldosyhptra';

function Card({ project, index }) {
  return (
    <motion.article
      variants={itemIn}
      className="group flex flex-col border border-hair bg-white transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-cobalt/50"
    >
      <div className="aspect-[5/3] overflow-hidden bg-tint">
        <img
          src={`/${project.image}`}
          alt={`Cuplikan ${project.title}`}
          className="h-full w-full object-cover transition-[scale] duration-300 group-hover:scale-[1.03] scale-[1.01]"
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          width="400"
          height="240"
        />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="text-[18px] font-semibold leading-snug text-ink">{project.title}</h3>
        <p className="mt-1.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-cobalt">
          {project.role} · {project.period} · {project.kind}
        </p>
        <p className="mt-2.5 line-clamp-3 text-[12px] leading-[1.55] text-muted">{project.summary}</p>
        <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.06em] text-muted/90">
          {project.stack.join(' · ')}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-hair px-5 py-3">
        <span className="font-mono text-[9px] tracking-[0.08em] text-muted">
          {String(index + 1).padStart(3, '0')} / {String(featured.length).padStart(3, '0')}
        </span>
        <span className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.08em]">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors duration-200 hover:text-ink"
          >
            Repo <span aria-hidden="true">↗</span>
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cobalt transition-colors duration-200 hover:text-deep"
            >
              Web <span aria-hidden="true">↗</span>
            </a>
          )}
        </span>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <motion.section
      id="proyek"
      className="bg-white"
      variants={sectionStagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 lg:py-20 xl:px-20">
        <motion.div variants={itemIn}>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="text-cobalt">04</span> / Proyek pilihan
          </p>
          <h2 className="mt-4 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[40px] lg:text-[44px]">
            Proyek pilihan.
          </h2>
        </motion.div>

        <motion.div
          variants={groupStagger}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((project, i) => (
            <Card key={project.id} project={project} index={i} />
          ))}
        </motion.div>

        {/* ===== Proyek lainnya ===== */}
        <motion.div variants={itemIn} className="mt-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Proyek lainnya</p>
          <motion.ul variants={groupStagger} className="mt-4 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {others.map((project) => (
              <motion.li
                key={project.id}
                variants={itemIn}
                className="flex items-baseline justify-between gap-4 border-b border-hair py-3"
              >
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold leading-snug text-ink">
                    {project.title}
                  </span>
                  <span className="mt-0.5 block truncate font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                    {project.role} · {project.stack.join(' · ')}
                  </span>
                </span>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] text-cobalt transition-colors duration-200 hover:text-deep"
                >
                  Repo <span aria-hidden="true">↗</span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div variants={itemIn} className="mt-10">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[44px] items-center gap-2 rounded-full border-[1.5px] border-ink px-6 font-mono text-[10px] uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:bg-ink hover:text-white"
          >
            Lihat repositori di GitHub <span aria-hidden="true">↗</span>
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}
