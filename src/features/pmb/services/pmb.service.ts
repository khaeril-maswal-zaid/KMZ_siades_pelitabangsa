import { mapPmbLandingResponse } from "@/features/pmb/mappers/pmb-landing.mapper";
import { pmbLandingMockResponse } from "@/features/pmb/mocks/pmb-landing.mock";
import type { PmbLandingData } from "@/features/pmb/types/pmb.types";
import api from "@/lib/axios";

export function isPmbMockMode() {
  return process.env.NEXT_PUBLIC_USE_MOCK_API !== "false";
}

export function getPmbLandingMockData(): PmbLandingData {
  return mapPmbLandingResponse(pmbLandingMockResponse);
}

export async function getPmbLandingData(): Promise<PmbLandingData> {
  if (isPmbMockMode()) {
    return getPmbLandingMockData();
  }

  const response = await api.get<unknown>("/pmb/landing");

  return mapPmbLandingResponse(response.data);
}
