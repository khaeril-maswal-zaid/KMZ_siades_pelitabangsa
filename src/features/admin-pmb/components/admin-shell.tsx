"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Bell,
  ChartNoAxesCombined,
  ChevronDown,
  Command,
  Headphones,
  LayoutDashboard,
  Menu,
  Search,
  UsersRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { CampusLogo } from "@/features/pmb/components/campus-logo";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";
import {
  adminSearchSchema,
  type AdminSearchValues,
} from "@/features/admin-pmb/schemas/admin.schema";

const navigation = [
  {
    label: "Command Center",
    description: "Ringkasan kerja hari ini",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Work Queue",
    description: "Kelola perjalanan pendaftar",
    href: "/admin/pendaftar",
    icon: UsersRound,
  },
  {
    label: "Monitoring",
    description: "Funnel, SLA, dan kapasitas",
    href: "/admin/monitoring",
    icon: ChartNoAxesCombined,
  },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data } = usePmbLanding();
  const [menuOpen, setMenuOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm<AdminSearchValues>({
    resolver: zodResolver(adminSearchSchema),
    defaultValues: { query: "" },
  });

  function submitSearch(values: AdminSearchValues) {
    if (!values.query) {
      return;
    }
    router.push(`/admin/pendaftar?q=${encodeURIComponent(values.query)}`);
    reset();
  }

  return (
    <div className="min-h-screen bg-[#f5f8fd] text-slate-950">
      {menuOpen && (
        <button
          type="button"
          aria-label="Tutup menu Admin"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5">
          {data ? (
            <CampusLogo campus={data.campus} />
          ) : (
            <div className="h-10 w-40 animate-pulse rounded-xl bg-slate-100" />
          )}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="grid size-9 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Tutup navigasi"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-5 pb-2 pt-5">
          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-700">
            <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />
            PMB Operations
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 px-3 py-4" aria-label="Navigasi Admin PMB">
          {navigation.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`group flex items-center gap-3 rounded-2xl px-3 py-3.5 transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-slate-50 text-slate-500 group-hover:bg-white group-hover:text-blue-700"
                  }`}
                >
                  <item.icon className="size-4.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold">{item.label}</span>
                  <span
                    className={`mt-0.5 block truncate text-[10px] ${
                      active ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {item.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-slate-100 p-4">
          <a
            href={data?.campus.contact.whatsappUrl ?? "#"}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 px-3 py-3 text-xs font-bold text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <span className="grid size-8 place-items-center rounded-xl bg-blue-50 text-blue-700">
              <Headphones className="size-4" />
            </span>
            Bantuan operasional
          </a>
          <div className="flex items-center gap-3 px-2 py-1.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-black text-white">
              RK
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-extrabold text-slate-900">
                Rani Kusumawardani
              </p>
              <p className="mt-0.5 truncate text-[10px] text-slate-400">
                Koordinator Admisi
              </p>
            </div>
            <ChevronDown className="size-3.5 text-slate-400" />
          </div>
        </div>
      </aside>

      <div className="lg:pl-[272px]">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
          <div className="flex h-20 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-600 lg:hidden"
              aria-label="Buka navigasi Admin"
            >
              <Menu className="size-4.5" />
            </button>

            <form
              onSubmit={handleSubmit(submitSearch)}
              className="relative max-w-xl flex-1"
            >
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                {...register("query")}
                className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                placeholder="Cari nama, nomor pendaftaran, email, atau prodi..."
                aria-label="Cari pendaftar"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[9px] font-bold text-slate-400 sm:inline-flex">
                <Command className="size-3" /> K
              </span>
            </form>

            <button
              type="button"
              className="relative grid size-11 shrink-0 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              aria-label="Notifikasi Admin"
            >
              <Bell className="size-4.5" />
              <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
          </div>
        </header>

        <main className="mx-auto min-h-[calc(100vh-80px)] max-w-[1540px] px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
