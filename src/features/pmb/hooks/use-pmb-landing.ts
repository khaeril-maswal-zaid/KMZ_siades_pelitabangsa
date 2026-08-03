"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getPmbLandingData,
  isPmbMockMode,
} from "@/features/pmb/services/pmb.service";

export const pmbQueryKeys = {
  all: ["pmb"] as const,
  landing: (source: "mock" | "api") =>
    [...pmbQueryKeys.all, "landing", source] as const,
};

export function usePmbLanding() {
  const mockMode = isPmbMockMode();

  return useQuery({
    queryKey: pmbQueryKeys.landing(mockMode ? "mock" : "api"),
    queryFn: getPmbLandingData,
    staleTime: 5 * 60 * 1000,
  });
}
