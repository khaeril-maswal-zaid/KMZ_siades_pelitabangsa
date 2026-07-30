"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getPmbDashboardData,
  getPmbDashboardMockData,
} from "@/features/pmb/services/dashboard.service";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";

export function usePmbDashboard() {
  const mockMode = isPmbMockMode();

  return useQuery({
    queryKey: ["pmb", "camaba", "dashboard", mockMode ? "mock" : "api"],
    queryFn: getPmbDashboardData,
    initialData: mockMode ? getPmbDashboardMockData : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 60 * 1000,
  });
}
