import type { Metadata } from "next";
import { DashboardPage } from "@/features/pmb/components/dashboard-page";

export const metadata: Metadata = {
  title: "Dashboard Camaba | PMB Universitas Arunika",
  description:
    "Pantau progres pendaftaran dan status penerimaan mahasiswa baru.",
};

export default function Page() {
  return <DashboardPage />;
}
