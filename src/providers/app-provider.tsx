"use client";

import { Toaster } from "sonner";
import { PmbRegistrationProvider } from "@/features/pmb/context/pmb-registration-provider";
import { QueryProvider } from "@/providers/query-provider";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <PmbRegistrationProvider>{children}</PmbRegistrationProvider>
      <Toaster
        richColors
        closeButton
        position="top-center"
        toastOptions={{ className: "font-sans" }}
      />
    </QueryProvider>
  );
}
