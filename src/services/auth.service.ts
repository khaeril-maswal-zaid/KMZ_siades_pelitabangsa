import api from "@/lib/axios";
import { getMasterStudyPrograms } from "@/features/pmb/services/master-data.service";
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
  const result = mapAuthenticationResponse(data, payload.email);
  return enrichStudyProgramSelection(result);
}

export async function registerUser(
  payload: RegisterUserRequest,
): Promise<AuthenticationResult> {
  const { data } = await api.post<unknown>("/auth/register-user", payload);
  return mapAuthenticationResponse(data, payload.email);
}

export const logout = async (): Promise<void> => {
  await api.post("/auth/logout");
};

async function enrichStudyProgramSelection(
  result: AuthenticationResult,
): Promise<AuthenticationResult> {
  if (!result.selection?.programId) {
    return result;
  }

  try {
    const programs = await getMasterStudyPrograms();
    const program = programs.find(
      (item) => item.id === result.selection?.programId,
    );

    return program
      ? {
          ...result,
          selection: {
            ...result.selection,
            level: result.selection.level || program.level,
            faculty: program.faculty.name,
            programName: result.selection.programName || program.name,
          },
        }
      : result;
  } catch {
    return result;
  }
}
