import {
  countryOptionsMock,
  religionOptionsMock,
} from "@/features/pmb/mocks/application-form.mock";
import {
  admissionPaths,
  studySystems,
} from "@/features/pmb/constants/registration-options";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type {
  PersonalReferenceOptions,
  RegistrationReferenceOptions,
} from "@/features/pmb/types/reference.types";
import api from "@/lib/axios";

type ApiResponse<T> = { data: T };

export function getRegistrationReferenceOptionsMock(): RegistrationReferenceOptions {
  return { studySystems, admissionPaths };
}

export async function getRegistrationReferenceOptions(): Promise<RegistrationReferenceOptions> {
  if (isPmbMockMode()) {
    return getRegistrationReferenceOptionsMock();
  }

  const response = await api.get<ApiResponse<RegistrationReferenceOptions>>(
    "/pmb/references/registration-options",
  );
  return response.data.data;
}

export function getPersonalReferenceOptionsMock(): PersonalReferenceOptions {
  return {
    countries: countryOptionsMock,
    religions: religionOptionsMock,
  };
}

export async function getPersonalReferenceOptions(): Promise<PersonalReferenceOptions> {
  if (isPmbMockMode()) {
    return getPersonalReferenceOptionsMock();
  }

  const response = await api.get<ApiResponse<PersonalReferenceOptions>>(
    "/pmb/references/personal-options",
  );
  return response.data.data;
}
