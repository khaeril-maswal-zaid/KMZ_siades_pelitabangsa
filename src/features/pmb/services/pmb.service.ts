import {
  mapMasterStudyProgramsToPmb,
  mapPmbLandingMockResponse,
} from "@/features/pmb/mappers/pmb-landing.mapper";
import { pmbLandingMockResponse } from "@/features/pmb/mocks/pmb-landing.mock";
import { getMasterStudyPrograms } from "@/features/pmb/services/master-data.service";
import type { PmbLandingData } from "@/features/pmb/types/pmb.types";

export function isPmbMockMode() {
  return process.env.NEXT_PUBLIC_USE_MOCK_API !== "false";
}

export function getPmbLandingMockData(): PmbLandingData {
  return mapPmbLandingMockResponse(pmbLandingMockResponse);
}

export async function getPmbLandingData(): Promise<PmbLandingData> {
  const masterPrograms = await getMasterStudyPrograms();

  console.log(masterPrograms);

  return {
    ...getPmbLandingMockData(),
    programs: mapMasterStudyProgramsToPmb(masterPrograms),
  };
}
