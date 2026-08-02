import type { Metadata } from "next";
import { LoginPage } from "@/features/pmb/components/login-page";

export const metadata: Metadata = {
  title: "Login Camaba | PMB Universitas Arunika",
  description:
    "Masuk ke dashboard calon mahasiswa untuk melanjutkan proses PMB.",
};

export default function Page() {
  return <LoginPage />;
}
