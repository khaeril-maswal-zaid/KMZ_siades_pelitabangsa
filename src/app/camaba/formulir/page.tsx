import type { Metadata } from "next";
import { ApplicationFormPage } from "@/features/pmb/components/application-form/application-form-page";

export const metadata: Metadata = {
  title: "Formulir Pendaftaran | PMB Universitas Arunika",
  description:
    "Lengkapi data diri, alamat, pendidikan, dan orang tua secara bertahap.",
};

export default function Page() {
  return <ApplicationFormPage />;
}
