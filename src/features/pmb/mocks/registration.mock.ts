import type {
  ApplicantSession,
  PmbDashboardData,
} from "@/features/pmb/types/registration.types";

export const registrationResultMock: Omit<
  ApplicantSession,
  "fullName" | "email" | "whatsapp" | "registeredAt"
> = {
  applicantNumber: "PMB-2026-001842",
  status: "Menunggu Pembayaran",
  token: "mock-pmb-token-2026",
};

export const pmbDashboardMock: PmbDashboardData = {
  applicationStatus: "Belum Melakukan Pembayaran",
  paymentStatus: "Menunggu Pembayaran",
  nextAction:
    "Lakukan pembayaran biaya pendaftaran untuk membuka formulir lengkap.",
  processSteps: [
    {
      id: "registration",
      label: "Registrasi",
      description: "Akun pendaftaran berhasil dibuat.",
      status: "completed",
    },
    {
      id: "login",
      label: "Login",
      description: "Kamu sudah masuk ke dashboard Camaba.",
      status: "completed",
    },
    {
      id: "confirm-selection",
      label: "Konfirmasi Pilihan",
      description: "Pastikan program studi yang dipilih sudah tepat.",
      status: "current",
    },
    {
      id: "payment",
      label: "Pembayaran",
      description: "Pembayaran biaya pendaftaran.",
      status: "upcoming",
    },
    {
      id: "application-form",
      label: "Formulir",
      description: "Lengkapi data pribadi dan pendidikan.",
      status: "upcoming",
    },
    {
      id: "verification",
      label: "Verifikasi",
      description: "Tim PMB memeriksa data pendaftaran.",
      status: "upcoming",
    },
    {
      id: "selection",
      label: "Seleksi",
      description: "Ikuti proses seleksi sesuai jadwal.",
      status: "upcoming",
    },
    {
      id: "announcement",
      label: "Pengumuman",
      description: "Lihat hasil seleksi penerimaan.",
      status: "upcoming",
    },
    {
      id: "re-registration",
      label: "Daftar Ulang",
      description: "Lengkapi tahap akhir sebagai mahasiswa baru.",
      status: "upcoming",
    },
  ],
};
