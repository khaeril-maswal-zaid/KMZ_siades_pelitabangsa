import type { PmbLandingData } from "@/features/pmb/types/pmb.types";

export const pmbLandingFallback: PmbLandingData = {
  academicYear: "2026/2027",
  registrationFee: 350_000,
  activeWave: {
    id: "wave-1",
    name: "Gelombang Prestasi",
    period: "1 Juli – 30 September 2026",
    status: "active",
  },
  programs: [
    {
      id: "informatika-s1",
      level: "S1",
      faculty: "Fakultas Teknologi & Desain",
      name: "Informatika",
      description:
        "Membangun solusi digital melalui rekayasa perangkat lunak, data, dan kecerdasan artifisial.",
      accent: "blue",
    },
    {
      id: "sistem-informasi-s1",
      level: "S1",
      faculty: "Fakultas Teknologi & Desain",
      name: "Sistem Informasi",
      description:
        "Menghubungkan strategi bisnis dan teknologi untuk menciptakan organisasi yang adaptif.",
      accent: "indigo",
    },
    {
      id: "manajemen-s1",
      level: "S1",
      faculty: "Fakultas Ekonomi & Bisnis",
      name: "Manajemen",
      description:
        "Mengasah kepemimpinan, kewirausahaan, dan pengambilan keputusan berbasis data.",
      accent: "cyan",
    },
    {
      id: "desain-komunikasi-visual-s1",
      level: "S1",
      faculty: "Fakultas Teknologi & Desain",
      name: "Desain Komunikasi Visual",
      description:
        "Menerjemahkan ide menjadi pengalaman visual yang relevan, strategis, dan berdampak.",
      accent: "sky",
    },
    {
      id: "teknologi-informasi-d3",
      level: "D3",
      faculty: "Fakultas Vokasi",
      name: "Teknologi Informasi",
      description:
        "Program terapan untuk menyiapkan talenta digital yang siap masuk ke industri.",
      accent: "cyan",
    },
    {
      id: "akuntansi-d3",
      level: "D3",
      faculty: "Fakultas Vokasi",
      name: "Akuntansi",
      description:
        "Menguasai praktik akuntansi, perpajakan, dan sistem keuangan digital.",
      accent: "blue",
    },
    {
      id: "magister-manajemen-s2",
      level: "S2",
      faculty: "Sekolah Pascasarjana",
      name: "Magister Manajemen",
      description:
        "Memperkuat kemampuan strategis untuk memimpin transformasi organisasi.",
      accent: "indigo",
    },
  ],
};
