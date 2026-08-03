import { schoolDirectoryMock } from "@/features/pmb/mocks/application-form.mock";
import { searchMasterVillages } from "@/features/pmb/services/master-data.service";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type {
  ApplicationFormDraft,
  ApplicationSubmission,
  SchoolLookupResult,
  VillageOption,
} from "@/features/pmb/types/application-form.types";
import api from "@/lib/axios";
import {
  normalizeSingle,
  type JsonApiResource,
  type JsonApiSingleDocument,
} from "@/lib/json-api";

export async function searchVillages(query: string): Promise<VillageOption[]> {
  const villages = await searchMasterVillages(query);

  return villages.map((village) => ({
    id: village.id,
    name: village.name,
    district: village.district.name,
    city: village.district.regency.name,
    province: village.district.regency.province.name,
    postalCode: "",
  }));
}

export async function lookupSchool(
  npsn: string,
): Promise<SchoolLookupResult | null> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return schoolDirectoryMock.find((school) => school.npsn === npsn) ?? null;
  }

  const response = await api.get<
    JsonApiSingleDocument<JsonApiResource<SchoolLookupResult>>
  >(
    `/pmb/references/schools/${npsn}`,
  );
  return normalizeSingle(response.data);
}

export async function saveApplicationDraft(
  draft: ApplicationFormDraft,
): Promise<ApplicationFormDraft> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ...draft, updatedAt: new Date().toISOString() };
  }

  const response = await api.put<
    JsonApiSingleDocument<JsonApiResource<ApplicationFormDraft>>
  >(
    "/pmb/camaba/application/draft",
    draft,
  );
  const savedDraft = normalizeSingle(response.data);
  if (!savedDraft) {
    throw new Error("Draft formulir tidak ditemukan pada respons backend.");
  }
  return savedDraft;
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

  const response = await api.post<
    JsonApiSingleDocument<JsonApiResource<ApplicationSubmission>>
  >(
    "/pmb/camaba/application/submit",
    payload,
  );
  const submission = normalizeSingle(response.data);
  if (!submission) {
    throw new Error("Data submission tidak ditemukan pada respons backend.");
  }
  return submission;
}
