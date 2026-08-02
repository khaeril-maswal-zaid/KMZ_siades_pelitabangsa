import type { Metadata } from "next";
import { ApplicationSuccessPage } from "@/features/pmb/components/application-form/application-success-page";

export const metadata: Metadata = {
  title: "Jadwal Seleksi | PMB Universitas Arunika",
  description:
    "Lihat jadwal Seleksi Tes Potensi Akademik setelah formulir pendaftaran terkirim.",
};

export default function Page() {
  return <ApplicationSuccessPage />;
}
