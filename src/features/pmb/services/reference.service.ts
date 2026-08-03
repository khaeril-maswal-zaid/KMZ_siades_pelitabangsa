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
import {
  normalizeSingle,
  type JsonApiResource,
  type JsonApiSingleDocument,
} from "@/lib/json-api";

export function getRegistrationReferenceOptionsMock(): RegistrationReferenceOptions {
  return { studySystems, admissionPaths };
}

export async function getRegistrationReferenceOptions(): Promise<RegistrationReferenceOptions> {
  if (isPmbMockMode()) {
    return getRegistrationReferenceOptionsMock();
  }

  const response = await api.get<
    JsonApiSingleDocument<JsonApiResource<RegistrationReferenceOptions>>
  >("/pmb/references/registration-options");
  const options = normalizeSingle(response.data);
  if (!options) {
    throw new Error("Opsi registrasi tidak ditemukan pada respons backend.");
  }
  return options;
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

  const response = await api.get<
    JsonApiSingleDocument<JsonApiResource<PersonalReferenceOptions>>
  >("/pmb/references/personal-options");
  const options = normalizeSingle(response.data);
  if (!options) {
    throw new Error("Opsi data diri tidak ditemukan pada respons backend.");
  }
  return options;
}
