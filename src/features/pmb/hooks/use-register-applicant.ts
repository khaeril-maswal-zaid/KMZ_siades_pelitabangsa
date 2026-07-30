"use client";

import { useMutation } from "@tanstack/react-query";
import { registerApplicant } from "@/features/pmb/services/registration.service";

export function useRegisterApplicant() {
  return useMutation({
    mutationFn: registerApplicant,
  });
}
