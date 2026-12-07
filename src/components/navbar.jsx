import { useEffect, useState } from "react";
import { HiHome, HiUser, HiBriefcase, HiCode, HiMail } from "react-icons/hi";

// Anchor section + label mono sesuai desain (docs/T01-navbar.md).
const LINKS = [
  { id: "about", label: "TENTANG" },
  { id: "pengalaman", label: "PENGALAMAN" },
  { id: "pencapaian", label: "PENCAPAIAN" },
  { id: "project", label: "PROYEK" },
];

// Bottom bar mobile: 5 item (pencapaian dilewati agar label tidak mepet di 360 px).
const MOBILE_LINKS = [
  { id: "home", label: "Beranda", icon: HiHome },
  { id: "about", label: "Tentang", icon: HiUser },
  { id: "pengalaman", label: "Kerja", icon: HiBriefcase },
  { id: "project", label: "Proyek", icon: HiCode },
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

  useEffect(() => {
    // Bagian aktif = section terakhir yang melewati area tepat di bawah navbar.
    const ids = ["home", ...LINKS.map((l) => l.id), "contact"];
    const handleScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop: bar penuh 72 px, latar putih, hairline bawah */}
      <header className="sticky top-0 z-40 hidden border-b border-hair bg-white/95 backdrop-blur md:block">
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-10 px-10 xl:px-20"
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
        className="fixed bottom-0 left-0 z-40 w-full border-t border-hair bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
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
