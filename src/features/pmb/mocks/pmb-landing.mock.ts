import type { PmbLandingApiResponse } from "@/features/pmb/schemas/pmb-landing.schema";

/**
 * Bentuk data ini sengaja mengikuti kontrak JSON Laravel (snake_case).
 * Ketika backend tersedia, endpoint GET /pmb/landing cukup mengembalikan
 * struktur yang sama dan service tidak perlu mengubah komponen UI.
 */
export const pmbLandingMockResponse = {
  data: {
    campus: {
      institution_type: "Universitas",
      name: "Arunika",
      description:
        "Platform Penerimaan Mahasiswa Baru Universitas Arunika untuk proses pendaftaran yang lebih mudah dan transparan.",
      contact: {
        whatsapp_label: "+62 812 3456 7890",
        whatsapp_url: "https://wa.me/6281234567890",
        email: "pmb@arunika.ac.id",
        address: "Gedung Rektorat, Lantai 1",
        help_hours: "Senin–Jumat, 08.00–16.00 WIB",
      },
    },
    academic_year: "2026/2027",
    registration_fee: 350_000,
    active_wave: {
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
        id: "teknologi-laboratorium-medis-d3",
        level: "D3",
        faculty: "Fakultas Ilmu Kesehatan",
        name: "Teknologi Laboratorium Medis",
        description:
          "Mempersiapkan tenaga laboratorium kesehatan yang teliti, terampil, dan beretika.",
        accent: "sky",
      },
      {
        id: "keperawatan-d3",
        level: "D3",
        faculty: "Fakultas Ilmu Kesehatan",
        name: "Keperawatan",
        description:
          "Pendidikan vokasi keperawatan dengan pengalaman klinis dan pendekatan humanis.",
        accent: "cyan",
      },
      {
        id: "teknologi-rekayasa-perangkat-lunak-d4",
        level: "D4",
        faculty: "Fakultas Teknologi Terapan",
        name: "Teknologi Rekayasa Perangkat Lunak",
        description:
          "Program sarjana terapan untuk merancang dan mengembangkan produk perangkat lunak industri.",
        accent: "blue",
      },
      {
        id: "teknologi-rekayasa-multimedia-d4",
        level: "D4",
        faculty: "Fakultas Teknologi Terapan",
        name: "Teknologi Rekayasa Multimedia",
        description:
          "Menggabungkan teknologi, desain, dan produksi media interaktif untuk kebutuhan industri kreatif.",
        accent: "indigo",
      },
      {
        id: "bisnis-digital-d4",
        level: "D4",
        faculty: "Fakultas Bisnis Terapan",
        name: "Bisnis Digital",
        description:
          "Membangun kompetensi bisnis, pemasaran, dan inovasi produk di ekosistem digital.",
        accent: "cyan",
      },
      {
        id: "akuntansi-manajerial-d4",
        level: "D4",
        faculty: "Fakultas Bisnis Terapan",
        name: "Akuntansi Manajerial",
        description:
          "Mengolah informasi keuangan menjadi dasar pengambilan keputusan bisnis yang strategis.",
        accent: "sky",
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
      {
        id: "magister-sistem-informasi-s2",
        level: "S2",
        faculty: "Sekolah Pascasarjana Teknologi",
        name: "Magister Sistem Informasi",
        description:
          "Mendalami tata kelola teknologi, transformasi digital, dan analitik organisasi.",
        accent: "blue",
      },
      {
        id: "magister-ilmu-komunikasi-s2",
        level: "S2",
        faculty: "Sekolah Pascasarjana Sosial",
        name: "Magister Ilmu Komunikasi",
        description:
          "Mengembangkan strategi komunikasi berbasis riset untuk organisasi dan masyarakat.",
        accent: "cyan",
      },
    ],
    admission_steps: [
      {
        id: "choose-program",
        order: 1,
        icon: "program",
        title: "Pilih program",
        description:
          "Tentukan jenjang dan program studi yang sesuai dengan tujuanmu.",
      },
      {
        id: "create-account",
        order: 2,
        icon: "account",
        title: "Buat akun",
        description:
          "Isi data akun dasar untuk menyimpan pilihan dan progresmu.",
      },
      {
        id: "registration-payment",
        order: 3,
        icon: "payment",
        title: "Selesaikan pembayaran",
        description:
          "Bayar biaya pendaftaran dan tunggu verifikasi dari tim PMB.",
      },
      {
        id: "complete-form",
        order: 4,
        icon: "form",
        title: "Lengkapi formulir",
        description:
          "Isi data pendaftaran lengkap dengan panduan langkah demi langkah.",
      },
    ],
    faqs: [
      {
        id: "start-registration",
        question: "Bagaimana cara memulai pendaftaran?",
        answer:
          "Pilih program studi yang kamu minati, klik Daftar Sekarang, lalu buat akun. Pilihanmu akan otomatis dibawa ke formulir registrasi dan masih bisa diubah.",
      },
      {
        id: "change-program",
        question: "Apakah saya dapat mengubah pilihan program studi?",
        answer:
          "Bisa. Pilihan jenjang, fakultas, dan program studi dapat diubah sebelum kamu melanjutkan ke tahap pembayaran pendaftaran.",
      },
      {
        id: "registration-form",
        question: "Kapan formulir pendaftaran lengkap dapat diisi?",
        answer:
          "Formulir lengkap terbuka setelah pembayaran biaya pendaftaran berhasil diverifikasi oleh tim PMB.",
      },
    ],
  },
} satisfies PmbLandingApiResponse;
