"use client";

import { useQuery } from "@tanstack/react-query";
import { pmbLandingFallback } from "@/features/pmb/data/landing-fallback";
import { getPmbLandingData } from "@/features/pmb/services/pmb.service";

export const pmbQueryKeys = {
  all: ["pmb"] as const,
  landing: () => [...pmbQueryKeys.all, "landing"] as const,
};

export function usePmbLanding() {
  return useQuery({
    queryKey: pmbQueryKeys.landing(),
    queryFn: getPmbLandingData,
    initialData: process.env.NEXT_PUBLIC_API_URL
      ? undefined
      : pmbLandingFallback,
  });
}
