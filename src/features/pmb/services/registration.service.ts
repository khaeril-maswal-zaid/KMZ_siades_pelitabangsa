import { registrationResultMock } from "@/features/pmb/mocks/registration.mock";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type {
  ApplicantSession,
  RegistrationPayload,
} from "@/features/pmb/types/registration.types";
import api from "@/lib/axios";

type RegistrationApiResponse = {
  data: ApplicantSession;
};

const MOCK_REGISTRATION_DELAY = 1_200;

export async function registerApplicant(
  payload: RegistrationPayload,
): Promise<ApplicantSession> {
  if (isPmbMockMode()) {
    await new Promise((resolve) =>
      window.setTimeout(resolve, MOCK_REGISTRATION_DELAY),
    );

    return {
      ...registrationResultMock,
      fullName: payload.account.fullName,
      email: payload.account.email,
      whatsapp: payload.account.whatsapp,
      registeredAt: new Date().toISOString(),
    };
  }

  const response = await api.post<RegistrationApiResponse>(
    "/pmb/register",
    payload,
  );

  return response.data.data;
}
