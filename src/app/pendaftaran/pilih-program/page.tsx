import type { Metadata } from "next";
import { ProgramSelectionPage } from "@/features/pmb/components/program-selection-page";

export const metadata: Metadata = {
  title: "Pilih Program Studi | PMB Universitas Arunika",
  description:
    "Pilih jenjang, fakultas, dan program studi untuk memulai pendaftaran mahasiswa baru.",
};

export default async function ChooseProgramPage({
  searchParams,
}: {
  searchParams: Promise<{
    program_studi?: string | string[];
  }>;
}) {
  const query = await searchParams;
  const initialProgramId =
    typeof query.program_studi === "string" ? query.program_studi : undefined;

  return <ProgramSelectionPage initialProgramId={initialProgramId} />;
}
