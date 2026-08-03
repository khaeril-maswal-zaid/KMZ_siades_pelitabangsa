"use client";

import { Toaster } from "sonner";
import { AuthProvider } from "@/features/auth/context/auth-provider";
import { PmbRegistrationProvider } from "@/features/pmb/context/pmb-registration-provider";
import { QueryProvider } from "@/providers/query-provider";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>
        <PmbRegistrationProvider>{children}</PmbRegistrationProvider>
      </AuthProvider>
      <Toaster
        richColors
        closeButton
        position="top-center"
        toastOptions={{ className: "font-sans" }}
      />
    </QueryProvider>
  );
}
