import { createPmbDashboardMock } from "@/features/pmb/mocks/registration.mock";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type {
  PmbDashboardData,
  PmbDashboardProgress,
} from "@/features/pmb/types/registration.types";
import api from "@/lib/axios";

type DashboardApiResponse = {
  data: PmbDashboardData;
};

export function getPmbDashboardMockData(
  progress: PmbDashboardProgress,
): PmbDashboardData {
  return createPmbDashboardMock(progress);
}

export async function getPmbDashboardData(
  progress: PmbDashboardProgress,
): Promise<PmbDashboardData> {
  if (isPmbMockMode()) {
    return getPmbDashboardMockData(progress);
  }

  const response = await api.get<DashboardApiResponse>("/pmb/camaba/dashboard");

  return response.data.data;
}
