import { adminApplicantsMock } from "@/features/admin-pmb/mocks/admin-applicants.mock";
import { adminDashboardMock } from "@/features/admin-pmb/mocks/admin-dashboard.mock";
import type {
  AdminApplicant,
  AdminDashboardData,
  ApplicantFilters,
  ReviewDecisionPayload,
} from "@/features/admin-pmb/types/admin.types";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import api from "@/lib/axios";

type ApiResponse<T> = { data: T };

let mockApplicantsState: AdminApplicant[] = adminApplicantsMock.map(
  (applicant) => ({
    ...applicant,
    documents: applicant.documents.map((document) => ({ ...document })),
    timeline: applicant.timeline.map((item) => ({ ...item })),
  }),
);

export function getAdminDashboardMockData(): AdminDashboardData {
  return adminDashboardMock;
}

export async function getAdminDashboard(): Promise<AdminDashboardData> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return getAdminDashboardMockData();
  }

  const response = await api.get<ApiResponse<AdminDashboardData>>(
    "/admin/pmb/dashboard",
  );
  return response.data.data;
}

export function getAdminApplicantsMockData(
  filters: ApplicantFilters = {},
): AdminApplicant[] {
  const normalizedQuery = filters.query?.trim().toLocaleLowerCase("id-ID");
  return mockApplicantsState.filter((applicant) => {
    const matchesQuery =
      !normalizedQuery ||
      [
        applicant.name,
        applicant.registrationNumber,
        applicant.email,
        applicant.program,
        applicant.school,
      ].some((value) =>
        value.toLocaleLowerCase("id-ID").includes(normalizedQuery),
      );
    const matchesStatus =
      !filters.status ||
      filters.status === "Semua" ||
      applicant.status === filters.status;
    const matchesStage =
      !filters.stage ||
      filters.stage === "Semua" ||
      applicant.stage === filters.stage;
    const matchesPriority =
      !filters.priority ||
      filters.priority === "Semua" ||
      applicant.priority === filters.priority;

    return matchesQuery && matchesStatus && matchesStage && matchesPriority;
  });
}

export async function getAdminApplicants(
  filters: ApplicantFilters,
): Promise<AdminApplicant[]> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    return getAdminApplicantsMockData(filters);
  }

  const response = await api.get<ApiResponse<AdminApplicant[]>>(
    "/admin/pmb/applicants",
    { params: filters },
  );
  return response.data.data;
}

export function getAdminApplicantMockData(
  applicantId: string,
): AdminApplicant | null {
  return (
    mockApplicantsState.find((applicant) => applicant.id === applicantId) ??
    null
  );
}

export async function getAdminApplicant(
  applicantId: string,
): Promise<AdminApplicant | null> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    return getAdminApplicantMockData(applicantId);
  }

  const response = await api.get<ApiResponse<AdminApplicant>>(
    `/admin/pmb/applicants/${applicantId}`,
  );
  return response.data.data;
}

export async function submitApplicantReview(
  payload: ReviewDecisionPayload,
): Promise<AdminApplicant> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 1_100));
    const current = getAdminApplicantMockData(payload.applicantId);
    if (!current) {
      throw new Error("Pendaftar tidak ditemukan.");
    }

    const approved = payload.decision === "approve";
    const updatedAt = new Date().toISOString();
    const updated: AdminApplicant = {
      ...current,
      stage: approved ? "Seleksi" : "Verifikasi",
      status: approved ? "Terverifikasi" : "Perlu Revisi",
      priority: approved ? "normal" : "high",
      completeness: approved ? 100 : current.completeness,
      slaDueAt: approved ? null : current.slaDueAt,
      lastActivityAt: updatedAt,
      internalNote:
        payload.note ||
        "Seluruh komponen administrasi telah diperiksa dan disetujui.",
      documents: approved
        ? current.documents.map((document) => ({
            ...document,
            status: "verified" as const,
          }))
        : current.documents,
      timeline: current.timeline.map((item) => {
        if (item.id === "verifikasi") {
          return {
            ...item,
            status: approved ? ("completed" as const) : ("current" as const),
            at: updatedAt,
          };
        }
        if (item.id === "seleksi") {
          return {
            ...item,
            status: approved ? ("current" as const) : ("upcoming" as const),
            at: approved ? updatedAt : null,
          };
        }
        return item;
      }),
    };

    mockApplicantsState = mockApplicantsState.map((applicant) =>
      applicant.id === updated.id ? updated : applicant,
    );
    return updated;
  }

  const response = await api.post<ApiResponse<AdminApplicant>>(
    `/admin/pmb/applicants/${payload.applicantId}/review`,
    payload,
  );
  return response.data.data;
}
