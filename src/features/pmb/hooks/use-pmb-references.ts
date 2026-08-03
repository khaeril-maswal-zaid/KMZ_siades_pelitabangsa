"use client";

import { useQuery } from "@tanstack/react-query";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import {
  getPersonalReferenceOptions,
  getPersonalReferenceOptionsMock,
  getRegistrationReferenceOptions,
  getRegistrationReferenceOptionsMock,
} from "@/features/pmb/services/reference.service";

export function useRegistrationReferenceOptions() {
  const mockMode = isPmbMockMode();
  return useQuery({
    queryKey: [
      "pmb",
      "reference",
      "registration-options",
      mockMode ? "mock" : "api",
    ],
    queryFn: getRegistrationReferenceOptions,
    initialData: mockMode ? getRegistrationReferenceOptionsMock : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 10 * 60 * 1000,
  });
}

export function usePersonalReferenceOptions() {
  const mockMode = isPmbMockMode();
  return useQuery({
    queryKey: [
      "pmb",
      "reference",
      "personal-options",
      mockMode ? "mock" : "api",
    ],
    queryFn: getPersonalReferenceOptions,
    initialData: mockMode ? getPersonalReferenceOptionsMock : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 10 * 60 * 1000,
  });
}
