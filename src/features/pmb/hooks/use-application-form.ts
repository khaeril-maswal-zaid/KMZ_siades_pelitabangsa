"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  lookupSchool,
  saveApplicationDraft,
  searchVillages,
  submitApplicationForm,
} from "@/features/pmb/services/application-form.service";

export function useVillageSearch(query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");

  return useQuery({
    queryKey: ["pmb", "master", "villages", normalizedQuery],
    queryFn: () => searchVillages(normalizedQuery),
    enabled: normalizedQuery.length >= 2,
    retry: 1,
    staleTime: 10 * 60 * 1000,
  });
}

export function useSchoolLookup(npsn: string) {
  return useQuery({
    queryKey: ["pmb", "reference", "school", npsn],
    queryFn: () => lookupSchool(npsn),
    enabled: /^\d{8}$/.test(npsn),
    retry: false,
    staleTime: 10 * 60 * 1000,
  });
}

export function useSaveApplicationDraft() {
  return useMutation({ mutationFn: saveApplicationDraft });
}

export function useSubmitApplicationForm() {
  return useMutation({ mutationFn: submitApplicationForm });
}
