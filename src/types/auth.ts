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
  study_program_id: string;
  class_schedule_id: string;
  admission_path_id: string;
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
  selection?: StudySelection;
};
