import api from "@/lib/axios";
import { mapAuthenticationResponse } from "@/mappers/auth.mapper";
import type {
  AuthenticationResult,
  LoginRequest,
  RegisterUserRequest,
} from "@/types/auth";

export async function login(
  payload: LoginRequest,
): Promise<AuthenticationResult> {
  const { data } = await api.post<unknown>("/auth/login", payload);
  return mapAuthenticationResponse(data, payload.email);
}

export async function registerUser(
  payload: RegisterUserRequest,
): Promise<AuthenticationResult> {
  const { data } = await api.post<unknown>("/auth/register-user", payload);
  return mapAuthenticationResponse(data, payload.email);
}

export const logout = async (): Promise<void> => {
  await api.delete("/auth/logout");
};
