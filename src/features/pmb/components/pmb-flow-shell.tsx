"use client";

import { Headphones, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { CampusLogo } from "@/features/pmb/components/campus-logo";
import { RegistrationProgress } from "@/features/pmb/components/registration-progress";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";

type PmbFlowShellProps = {
  currentStep: 1 | 2 | 3 | 4 | 5;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function PmbFlowShell({
  currentStep,
  eyebrow,
  title,
  description,
  children,
}: PmbFlowShellProps) {
  const { data } = usePmbLanding();

  if (!data) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f4f8ff]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f8fd] text-slate-950">
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            aria-label="Kembali ke Landing Page PMB"
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
          >
            <CampusLogo campus={data.campus} />
          </Link>
          <a
            href={data.campus.contact.whatsappUrl}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-600 transition-colors hover:border-blue-200 hover:text-blue-700 sm:px-4 sm:text-sm"
          >
            <Headphones className="size-4 text-blue-600" />
            <span className="hidden sm:inline">Butuh bantuan?</span>
            <span className="sm:hidden">Bantuan</span>
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
          <div className="pointer-events-none absolute left-1/2 top-0 h-52 w-[720px] -translate-x-1/2 rounded-full bg-blue-100/70 blur-[90px]" />
          <div className="relative mx-auto max-w-[1060px] px-5 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-12">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-700">
                <ShieldCheck className="size-3.5" />
                {eyebrow}
              </span>
              <h1 className="mt-5 text-3xl font-bold tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                {description}
              </p>
            </div>
            <div className="mx-auto mt-9 max-w-2xl">
              <RegistrationProgress currentStep={currentStep} />
            </div>
          </div>
        </section>

        {children}
      </main>
    </div>
  );
}
