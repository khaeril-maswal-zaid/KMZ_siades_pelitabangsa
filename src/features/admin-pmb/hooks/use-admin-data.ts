"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAdminApplicant,
  getAdminApplicantMockData,
  getAdminApplicants,
  getAdminApplicantsMockData,
  getAdminDashboard,
  getAdminDashboardMockData,
  submitApplicantReview,
} from "@/features/admin-pmb/services/admin.service";
import type {
  AdminApplicant,
  ApplicantFilters,
} from "@/features/admin-pmb/types/admin.types";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";

export function useAdminDashboard() {
  const mockMode = isPmbMockMode();
  return useQuery({
    queryKey: ["admin-pmb", "dashboard", mockMode ? "mock" : "api"],
    queryFn: getAdminDashboard,
    initialData: mockMode ? getAdminDashboardMockData : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 60 * 1000,
  });
}

export function useAdminApplicants(filters: ApplicantFilters) {
  const mockMode = isPmbMockMode();
  return useQuery({
    queryKey: ["admin-pmb", "applicants", filters, mockMode ? "mock" : "api"],
    queryFn: () => getAdminApplicants(filters),
    initialData: mockMode
      ? () => getAdminApplicantsMockData(filters)
      : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 30 * 1000,
  });
}

export function useAdminApplicant(applicantId: string) {
  const mockMode = isPmbMockMode();
  return useQuery({
    queryKey: ["admin-pmb", "applicant", applicantId],
    queryFn: () => getAdminApplicant(applicantId),
    initialData: mockMode
      ? () => getAdminApplicantMockData(applicantId)
      : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 30 * 1000,
  });
}

export function useApplicantReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: submitApplicantReview,
    onSuccess: (applicant) => {
      queryClient.setQueryData<AdminApplicant>(
        ["admin-pmb", "applicant", applicant.id],
        applicant,
      );
      void queryClient.invalidateQueries({
        queryKey: ["admin-pmb", "applicants"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["admin-pmb", "dashboard"],
      });
    },
  });
}
