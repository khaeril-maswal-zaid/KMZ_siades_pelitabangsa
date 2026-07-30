import type { Metadata } from "next";
import { ApplicationSuccessPage } from "@/features/pmb/components/application-form/application-success-page";

export const metadata: Metadata = {
  title: "Formulir Terkirim | PMB Universitas Arunika",
  description:
    "Formulir pendaftaran berhasil dikirim dan menunggu verifikasi administrasi.",
};

export default function Page() {
  return <ApplicationSuccessPage />;
}
