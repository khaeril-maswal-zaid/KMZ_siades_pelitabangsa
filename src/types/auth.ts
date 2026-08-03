import type {
  ApplicantSession,
  StudySelection,
} from "@/features/pmb/types/registration.types";

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterUserRequest = {
  full_name: string;
  email: string;
  phone: string;
  password: string;
  password_confirmation: string;
  selection?: StudySelection;
  level?: string;
  faculty?: string;
  program_id?: string;
  program_name?: string;
  study_system?: string;
  admission_path_id?: string;
  admission_path_name?: string;
  admission_path_description?: string;
  wave_id?: string;
  wave_name?: string;
  registration_fee?: number;
};

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  phone: string;
};

export type AuthenticationResult = {
  token: string;
  user: AuthUser;
  applicant: ApplicantSession;
};
