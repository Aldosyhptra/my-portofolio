import { useEffect, useState } from "react";
import { HiHome, HiUser, HiBriefcase, HiCode, HiMail } from "react-icons/hi";

// Anchor section + label mono sesuai desain (docs/T01-navbar.md).
const LINKS = [
  { id: "about", label: "TENTANG" },
  { id: "pengalaman", label: "PENGALAMAN" },
  { id: "pencapaian", label: "PENCAPAIAN" },
  { id: "proyek", label: "PROYEK" },
];

// Bottom bar mobile: 5 item (pencapaian dilewati agar label tidak mepet di 360 px).
const MOBILE_LINKS = [
  { id: "home", label: "Beranda", icon: HiHome },
  { id: "about", label: "Tentang", icon: HiUser },
  { id: "pengalaman", label: "Kerja", icon: HiBriefcase },
  { id: "proyek", label: "Proyek", icon: HiCode },
  { id: "contact", label: "Kontak", icon: HiMail },
];

// Logo pixel: empat kotak 6 px membentuk belah ketupat, kotak bawah kuning.
function PixelMark() {
  const kotak = [
    "left-1.5 top-0 bg-cobalt",
    "left-0 top-1.5 bg-cobalt",
    "left-3 top-1.5 bg-cobalt",
    "left-1.5 top-3 bg-lemon",
  ];
  return (
    <span aria-hidden="true" className="relative block h-[18px] w-[18px]">
      {kotak.map((c) => (
        <span key={c} className={`absolute h-1.5 w-1.5 ${c}`} />
      ))}
    </span>
  );
}

const Navbar = () => {
  const [active, setActive] = useState("home");
  // `floating` = halaman sudah bergeser dari paling atas → navbar jadi pill melayang.
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    // Satu listener untuk dua hal: section aktif + status pill.
    const ids = ["home", ...LINKS.map((l) => l.id), "contact"];
    const handleScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive((prev) => (prev === current ? prev : current));
      setFloating((prev) => (window.scrollY > 24) === prev ? prev : !prev);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop: bar penuh 72 px, latar putih, hairline bawah */}
      <header
        className={
          "fixed inset-x-0 top-0 z-40 hidden border-b md:block motion-safe:transition-[background-color,border-color,padding] motion-safe:duration-300 " +
          (floating ? "border-transparent bg-transparent px-4 pt-3" : "border-hair bg-white/95 px-0 pt-0 backdrop-blur")
        }
      >
        <nav
          aria-label="Navigasi utama"
          className={
            "mx-auto flex items-center gap-10 border motion-safe:transition-all motion-safe:duration-300 " +
            (floating
              ? "h-[60px] max-w-[1180px] rounded-full border-hair bg-white/85 pl-5 pr-2 shadow-[0_12px_32px_-16px_rgba(14,27,63,0.35)] backdrop-blur-xl"
              : "h-[72px] max-w-[1440px] border-transparent px-10 xl:px-20")
          }
        >
          <a
            href="#home"
            className="flex shrink-0 items-center gap-3 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
          >
            <PixelMark />
            <span className="text-[17px] font-bold tracking-tight">Aldo Syahputra</span>
          </a>

          <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-muted lg:block">
            Junior Web Developer
          </span>

          <div className="ml-auto flex items-center gap-8">
            {LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={
                  "font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 " +
                  (active === id ? "text-ink" : "text-muted hover:text-ink")
                }
              >
                + {label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="ml-2 inline-flex h-[42px] shrink-0 items-center rounded-full bg-cobalt px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
          >
            Kontak
          </a>
        </nav>
      </header>

      {/* Mobile: bottom bar 5 item */}
      <nav
        aria-label="Navigasi bawah"
        className={
          "fixed z-40 border border-hair bg-white/95 backdrop-blur motion-safe:transition-all motion-safe:duration-300 md:hidden " +
          (floating
            ? "inset-x-2 bottom-2 rounded-2xl pb-[env(safe-area-inset-bottom)] shadow-[0_12px_32px_-16px_rgba(14,27,63,0.35)]"
            : "inset-x-0 bottom-0 rounded-none pb-[env(safe-area-inset-bottom)]")
        }
      >
        <ul className="grid grid-cols-5">
          {MOBILE_LINKS.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={
                  "flex flex-col items-center gap-0.5 py-2.5 text-[10px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt " +
                  (active === id ? "text-cobalt" : "text-muted")
                }
              >
                <Icon size={20} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
