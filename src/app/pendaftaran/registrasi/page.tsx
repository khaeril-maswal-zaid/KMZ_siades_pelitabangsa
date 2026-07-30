import type { Metadata } from "next";
import { RegistrationPage } from "@/features/pmb/components/registration-page";

export const metadata: Metadata = {
  title: "Registrasi Akun | PMB Universitas Arunika",
  description:
    "Buat akun calon mahasiswa dan konfirmasi pilihan program studi.",
};

export default function Page() {
  return <RegistrationPage />;
}
