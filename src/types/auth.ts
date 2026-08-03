import type { ApplicantSession } from "@/features/pmb/types/registration.types";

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
