import type { RegistrationPayload } from "@/features/pmb/types/registration.types";
import { registerUser } from "@/services/auth.service";
import type { AuthenticationResult } from "@/types/auth";

export async function registerApplicant(
  payload: RegistrationPayload,
): Promise<AuthenticationResult> {
  return registerUser({
    full_name: payload.account.fullName,
    email: payload.account.email,
    phone: payload.account.whatsapp,
    password: payload.account.password,
    password_confirmation: payload.account.password,
    study_program_id: payload.selection.programId,
    class_schedule_id: payload.selection.studySystemId,
    admission_path_id: payload.selection.admissionPathId,
  });
}
