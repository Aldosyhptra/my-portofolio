// Variant reveal bersama: satu kontainer mengatur urutan, tiap anak memakai itemIn.
// Dipakai daftar skill (about) dan daftar "Proyek lainnya" (projects).
export const listStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

export const itemIn = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

// Section masuk: kontainer mengatur urutan anak (maks 3 lapis), tiap anak pakai itemIn.
// Dipakai section yang sudah dikerjakan dengan gaya terang (T03 dan seterusnya).
export const sectionStagger = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

export const groupStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
