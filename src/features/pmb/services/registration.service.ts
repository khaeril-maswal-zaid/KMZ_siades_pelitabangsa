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
    selection: payload.selection,
    level: payload.selection.level,
    faculty: payload.selection.faculty,
    program_id: payload.selection.programId,
    program_name: payload.selection.programName,
    study_system: payload.selection.studySystem,
    admission_path_id: payload.selection.admissionPathId,
    admission_path_name: payload.selection.admissionPathName,
    admission_path_description: payload.selection.admissionPathDescription,
    wave_id: payload.selection.waveId,
    wave_name: payload.selection.waveName,
    registration_fee: payload.selection.registrationFee,
  });
}
