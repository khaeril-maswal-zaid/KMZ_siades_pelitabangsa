"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  generateVirtualAccount,
  getPaymentMethods,
  getPaymentMethodsMockData,
  simulateSuccessfulPayment,
} from "@/features/pmb/services/payment.service";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";

export function usePaymentMethods() {
  const mockMode = isPmbMockMode();
  return useQuery({
    queryKey: ["pmb", "payment-methods", mockMode ? "mock" : "api"],
    queryFn: getPaymentMethods,
    initialData: mockMode ? getPaymentMethodsMockData : undefined,
    staleTime: mockMode ? Number.POSITIVE_INFINITY : 5 * 60 * 1000,
  });
}

export function useGenerateVirtualAccount() {
  return useMutation({ mutationFn: generateVirtualAccount });
}

export function useSimulatePayment() {
  return useMutation({ mutationFn: simulateSuccessfulPayment });
}
