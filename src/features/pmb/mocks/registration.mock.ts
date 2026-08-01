import type {
  ApplicantSession,
  PmbDashboardData,
  PmbDashboardProgress,
} from "@/features/pmb/types/registration.types";

export const registrationResultMock: Omit<
  ApplicantSession,
  "fullName" | "email" | "whatsapp" | "registeredAt"
> = {
  accountId: "CAM-ACCOUNT-001842",
  applicantNumber: null,
  status: "Menunggu Pembayaran",
  token: "mock-pmb-token-2026",
};

export function createPmbDashboardMock(
  progress: PmbDashboardProgress,
): PmbDashboardData {
  const isPaid = progress.paymentStatus === "paid";
  const isSubmitted = progress.formSubmitted;

  return {
    applicationStatus: isSubmitted
      ? "Menunggu Verifikasi Administrasi"
      : isPaid
        ? "Pembayaran Berhasil"
        : "Belum Melakukan Pembayaran",
    paymentStatus: isPaid ? "Pembayaran Berhasil" : "Menunggu Pembayaran",
    nextAction: isSubmitted
      ? "Formulir telah diterima. Pantau dashboard untuk hasil verifikasi administrasi."
      : isPaid
        ? "Pembayaran terverifikasi. Lengkapi formulir pendaftaran untuk melanjutkan."
        : "Lakukan pembayaran biaya pendaftaran untuk membuka formulir lengkap.",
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
      status: "completed",
    },
    {
      id: "payment",
      label: "Pembayaran",
      description: "Pembayaran biaya pendaftaran.",
      status: isPaid ? "completed" : "current",
    },
    {
      id: "application-form",
      label: "Formulir",
      description: "Lengkapi data pribadi dan pendidikan.",
      status: isSubmitted ? "completed" : isPaid ? "current" : "upcoming",
    },
    {
      id: "verification",
      label: "Verifikasi",
      description: "Tim PMB memeriksa data pendaftaran.",
      status: isSubmitted ? "current" : "upcoming",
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
}
