import { pmbDashboardMock } from "@/features/pmb/mocks/registration.mock";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type { PmbDashboardData } from "@/features/pmb/types/registration.types";
import api from "@/lib/axios";

type DashboardApiResponse = {
  data: PmbDashboardData;
};

export function getPmbDashboardMockData(): PmbDashboardData {
  return pmbDashboardMock;
}

export async function getPmbDashboardData(): Promise<PmbDashboardData> {
  if (isPmbMockMode()) {
    return getPmbDashboardMockData();
  }

  const response = await api.get<DashboardApiResponse>("/pmb/camaba/dashboard");

  return response.data.data;
}
