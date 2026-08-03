import type { ReactNode } from "react";
import { AuthenticatedRoute } from "@/features/auth/components/authenticated-route";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <AuthenticatedRoute>{children}</AuthenticatedRoute>;
}
