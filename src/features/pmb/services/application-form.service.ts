import {
  schoolDirectoryMock,
  villageOptionsMock,
} from "@/features/pmb/mocks/application-form.mock";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type {
  ApplicationFormDraft,
  ApplicationSubmission,
  SchoolLookupResult,
  VillageOption,
} from "@/features/pmb/types/application-form.types";
import api from "@/lib/axios";

type ApiResponse<T> = {
  data: T;
};

export async function searchVillages(query: string): Promise<VillageOption[]> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
    if (normalizedQuery.length < 2) {
      return [];
    }

    return villageOptionsMock.filter((item) =>
      item.name.toLocaleLowerCase("id-ID").includes(normalizedQuery),
    );
  }

  const response = await api.get<ApiResponse<VillageOption[]>>(
    "/pmb/references/villages",
    { params: { search: query } },
  );
  return response.data.data;
}

export async function lookupSchool(
  npsn: string,
): Promise<SchoolLookupResult | null> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return schoolDirectoryMock.find((school) => school.npsn === npsn) ?? null;
  }

  const response = await api.get<ApiResponse<SchoolLookupResult | null>>(
    `/pmb/references/schools/${npsn}`,
  );
  return response.data.data;
}

export async function saveApplicationDraft(
  draft: ApplicationFormDraft,
): Promise<ApplicationFormDraft> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ...draft, updatedAt: new Date().toISOString() };
  }

  const response = await api.put<ApiResponse<ApplicationFormDraft>>(
    "/pmb/camaba/application/draft",
    draft,
  );
  return response.data.data;
}

export async function submitApplicationForm(payload: {
  accountId: string;
  draft: ApplicationFormDraft;
}): Promise<ApplicationSubmission> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 1_600));
    const submittedAt = new Date();
    const registrationDigits = payload.accountId.replace(/\D/g, "").slice(-6);
    const applicantNumber = `PMB-${submittedAt.getFullYear()}-${registrationDigits.padStart(6, "0")}`;
    return {
      applicantNumber,
      status: "Jadwal Seleksi Tes Potensi Akademik",
      submittedAt: submittedAt.toISOString(),
      submissionNumber: `FORM-${applicantNumber.replace("PMB-", "")}`,
    };
  }

  const response = await api.post<ApiResponse<ApplicationSubmission>>(
    "/pmb/camaba/application/submit",
    payload,
  );
  return response.data.data;
}
