"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getPmbDashboardData,
  getPmbDashboardMockData,
} from "@/features/pmb/services/dashboard.service";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type { PmbDashboardProgress } from "@/features/pmb/types/registration.types";

export function usePmbDashboard(progress: PmbDashboardProgress) {
  const mockMode = isPmbMockMode();

  return useQuery({
    queryKey: [
      "pmb",
      "camaba",
      "dashboard",
      progress.paymentStatus,
      progress.formSubmitted,
      mockMode ? "mock" : "api",
    ],
    queryFn: () => getPmbDashboardData(progress),
    initialData: mockMode ? () => getPmbDashboardMockData(progress) : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 60 * 1000,
  });
}
