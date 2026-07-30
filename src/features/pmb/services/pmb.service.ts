import { pmbLandingFallback } from "@/features/pmb/data/landing-fallback";
import type { PmbLandingData } from "@/features/pmb/types/pmb.types";
import api from "@/lib/axios";

type PmbLandingResponse = {
  data: PmbLandingData;
};

export async function getPmbLandingData(): Promise<PmbLandingData> {
  if (!process.env.NEXT_PUBLIC_API_URL) {
    return pmbLandingFallback;
  }

  const response = await api.get<PmbLandingResponse>("/pmb/landing");

  return response.data.data;
}
