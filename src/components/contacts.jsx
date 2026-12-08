import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';
import { sectionStagger, itemIn } from '../lib/motion.js';

// Kontak (docs/T07-kontak.md): section cobalt, empat pill sosial di kiri, form di kanan.
// Formspree yang sudah terpasang + honeypot; validasi klien: pola email & pesan ≥ 10 karakter.
const viewport = { once: true, amount: 0.15 };
const FORMSPREE = 'https://formspree.io/f/mdkzrwke';

const socials = [
  { label: 'GITHUB', href: `https://github.com/${profile.github}` },
  { label: 'LINKEDIN', href: profile.linkedin },
  { label: 'INSTAGRAM', href: `https://www.instagram.com/${profile.instagram}` },
  { label: 'WHATSAPP', href: `https://wa.me/${profile.phone}` },
];

// Strip piksel 20 kotak 8 px bergantian kuning/cobalt tua.
const strip = Array.from({ length: 20 }, (_, i) => (i % 2 === 0 ? 'bg-lemon' : 'bg-deep'));

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus('error');
      setError('Format email belum benar, contoh: nama@domain.com.');
      return;
    }
    if (message.length < 10) {
      setStatus('error');
      setError('Pesan minimal 10 karakter agar saya paham konteksnya.');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        setStatus('success');
      } else {
        setStatus('error');
        setError('Pesan gagal terkirim. Coba lagi atau hubungi lewat WhatsApp.');
      }
    } catch {
      setStatus('error');
      setError('Gagal terhubung. Periksa koneksi atau hubungi lewat WhatsApp.');
    }
  };

  const inputClass =
    'h-[52px] w-full rounded-md border border-hair bg-white px-4 text-[14px] text-ink placeholder:text-muted/70 focus:border-cobalt focus:outline-none focus-visible:ring-2 focus-visible:ring-lemon';

  return (
    <motion.section
      id="contact"
      className="bg-cobalt"
      variants={sectionStagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-24 pt-16 md:px-10 md:pb-10 lg:pb-12 lg:pt-16 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,580px)] lg:gap-20">
          {/* ===== Kiri: ajakan + sosial + identitas ===== */}
          <motion.div variants={itemIn}>
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-lemon" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white">
                <span className="text-white">05</span> / Kontak
              </span>
            </p>

            <h2 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[46px]">
              Mari bikin
              <span className="block text-lemon">sesuatu yang rapi.</span>
            </h2>

            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.6] text-[#EFF3FE] sm:text-[16px]">
              Terbuka untuk magang, freelance, dan kolaborasi proyek. Silakan hubungi lewat email
              atau WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[44px] items-center rounded-full border border-[#8FA3E8] px-5 font-mono text-[11px] uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:border-lemon hover:bg-white hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lemon focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="mt-9 border-t border-white/25 pt-5">
              <p className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-white">
                {profile.name}
              </p>
              <p className="mt-1 text-[13px] text-[#EFF3FE]">Junior Web Developer — Yogyakarta, Indonesia</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block w-fit font-mono text-[11px] tracking-[0.02em] text-white underline decoration-white/40 underline-offset-4 transition-colors duration-200 hover:decoration-lemon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lemon focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
              >
                {profile.email}
              </a>
              <a
                href="https://aldo-portfolio-seven.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block w-fit font-mono text-[11px] tracking-[0.02em] text-[#EFF3FE] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lemon focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt"
              >
                aldo-portfolio-seven.vercel.app
              </a>
            </div>
          </motion.div>

          {/* ===== Kanan: form ===== */}
          <motion.div variants={itemIn}>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {/* Honeypot Formspree — robot mengisi, manusia tidak melihatnya */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <label
                  htmlFor="nama"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-white"
                >
                  Nama
                </label>
                <input id="nama" name="nama" type="text" required className={inputClass} placeholder="Nama kamu" />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-white"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className={inputClass}
                  placeholder="nama@domain.com"
                />
              </div>

              <div>
                <label
                  htmlFor="pesan"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-white"
                >
                  Pesan
                </label>
                <textarea
                  id="pesan"
                  name="message"
                  rows={5}
                  required
                  className="min-h-[150px] w-full resize-y rounded-md border border-hair bg-white px-4 py-3 text-[14px] text-ink placeholder:text-muted/70 focus:border-cobalt focus:outline-none focus-visible:ring-2 focus-visible:ring-lemon"
                  placeholder="Ceritakan singkat proyek atau posisi yang kamu tawarkan."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-1 inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-lemon font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:bg-[#ffdf3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-cobalt disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'sending' ? 'Mengirim…' : 'Kirim pesan'}
                <span aria-hidden="true">▸</span>
              </button>

              {/* Status kirim — dibacakan pembaca layar */}
              <p aria-live="polite" className="min-h-[20px] font-mono text-[11px] leading-relaxed">
                {status === 'success' && (
                  <span className="text-white">Pesan terkirim. Terima kasih, saya balas secepatnya.</span>
                )}
                {status === 'error' && <span className="text-white">{error}</span>}
              </p>
            </form>

            {/* Strip piksel */}
            <div aria-hidden="true" className="mt-[30px] flex gap-[6px]">
              {strip.map((c, i) => (
                <span key={i} className={`h-2 w-2 ${c}`} />
              ))}
            </div>
          </motion.div>
        </div>

        <motion.p
          variants={itemIn}
          className="mt-12 border-t border-white/25 pt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-white"
        >
          © 2026 {profile.name} · Blueprint × Pixel
        </motion.p>
      </div>
    </motion.section>
  );
}
