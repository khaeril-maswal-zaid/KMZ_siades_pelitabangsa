import {
  countryOptionsMock,
  religionOptionsMock,
} from "@/features/pmb/mocks/application-form.mock";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import {
  getMasterAdmissionPaths,
  getMasterClassSchedules,
} from "@/features/pmb/services/master-data.service";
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

export async function getRegistrationReferenceOptions(): Promise<RegistrationReferenceOptions> {
  const [classSchedules, masterAdmissionPaths] = await Promise.all([
    getMasterClassSchedules(),
    getMasterAdmissionPaths(),
  ]);

  return {
    studySystems: classSchedules,
    admissionPaths: masterAdmissionPaths,
  };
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
