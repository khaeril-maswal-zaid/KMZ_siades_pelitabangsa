import type { Metadata } from "next";
import { RegistrationPage } from "@/features/pmb/components/registration-page";

export const metadata: Metadata = {
  title: "Registrasi Akun | PMB Universitas Arunika",
  description:
    "Buat akun calon mahasiswa untuk memantau seluruh proses PMB.",
};

export default function Page() {
  return <RegistrationPage />;
}
