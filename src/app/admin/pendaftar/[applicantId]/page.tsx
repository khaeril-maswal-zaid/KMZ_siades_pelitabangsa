import { ApplicantDetailPage } from "@/features/admin-pmb/components/applicants/applicant-detail-page";

export const metadata = {
  title: "Workspace Pendaftar",
};

export default async function Page({
  params,
}: {
  params: Promise<{ applicantId: string }>;
}) {
  const { applicantId } = await params;
  return <ApplicantDetailPage applicantId={applicantId} />;
}
