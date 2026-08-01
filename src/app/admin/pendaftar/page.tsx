import type {
  AdminApplicantStage,
  AdminApplicantStatus,
  AdminPriority,
} from "@/features/admin-pmb/types/admin.types";
import { ApplicantQueuePage } from "@/features/admin-pmb/components/applicants/applicant-queue-page";

export const metadata = {
  title: "Work Queue",
};

const validStatuses = new Set([
  "Menunggu Pembayaran",
  "Menunggu Verifikasi",
  "Perlu Revisi",
  "Terverifikasi",
  "Lulus Seleksi",
]);
const validStages = new Set([
  "Pembayaran",
  "Formulir",
  "Verifikasi",
  "Seleksi",
  "Daftar Ulang",
]);
const validPriorities = new Set(["urgent", "high", "normal"]);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const status =
    typeof params.status === "string" && validStatuses.has(params.status)
      ? (params.status as AdminApplicantStatus)
      : "Semua";
  const stage =
    typeof params.stage === "string" && validStages.has(params.stage)
      ? (params.stage as AdminApplicantStage)
      : "Semua";
  const priority =
    typeof params.priority === "string" && validPriorities.has(params.priority)
      ? (params.priority as AdminPriority)
      : "Semua";

  return (
    <ApplicantQueuePage
      initialQuery={query}
      initialStatus={status}
      initialStage={stage}
      initialPriority={priority}
    />
  );
}
