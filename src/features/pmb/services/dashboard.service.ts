import { createPmbDashboardMock } from "@/features/pmb/mocks/registration.mock";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type {
  PmbDashboardData,
  PmbDashboardProgress,
} from "@/features/pmb/types/registration.types";
import api from "@/lib/axios";
import {
  normalizeSingle,
  type JsonApiResource,
  type JsonApiSingleDocument,
} from "@/lib/json-api";

type DashboardApiDocument = JsonApiSingleDocument<
  JsonApiResource<PmbDashboardData>
>;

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

  const response = await api.get<DashboardApiDocument>(
    "/pmb/camaba/dashboard",
  );
  const dashboard = normalizeSingle(response.data);
  if (!dashboard) {
    throw new Error("Data dashboard Camaba tidak ditemukan.");
  }

  return dashboard;
}
