import type { Metadata } from "next";
import { AdminShell } from "@/features/admin-pmb/components/admin-shell";

export const metadata: Metadata = {
  title: {
    default: "Admin PMB | Universitas Arunika",
    template: "%s | Admin PMB Universitas Arunika",
  },
  description: "Operations control center untuk pengelolaan proses PMB.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
