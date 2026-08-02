"use client";

import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileCheck2,
  IdCard,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PmbFlowShell } from "@/features/pmb/components/pmb-flow-shell";
import { usePmbRegistration } from "@/features/pmb/context/pmb-registration-provider";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export function ApplicationSuccessPage() {
  const router = useRouter();
  const { applicant, formSubmission, isReady, selection } = usePmbRegistration();

  useEffect(() => {
    if (isReady && (!applicant || !formSubmission || !selection)) {
      router.replace("/dashboard");
    }
  }, [applicant, formSubmission, isReady, router, selection]);

  if (!isReady || !applicant || !formSubmission || !selection) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f8fd]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  const selectionDate = new Date(formSubmission.submittedAt);
  selectionDate.setDate(selectionDate.getDate() + 2);
  selectionDate.setHours(9, 0, 0, 0);

  return (
    <PmbFlowShell
      authenticatedArea
      currentStep={5}
      eyebrow="Tahap akhir"
      title="Jadwal Seleksi TPA tersedia."
      description="Formulir pendaftaranmu sudah terkirim. Berikut jadwal Seleksi Tes Potensi Akademik yang perlu kamu ikuti."
    >
      <section className="mx-auto max-w-[820px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="overflow-hidden rounded-[32px] border border-emerald-200 bg-white shadow-[0_24px_70px_rgba(30,64,110,0.1)]">
          <div className="relative overflow-hidden bg-emerald-50 px-6 py-10 text-center sm:px-10">
            <div className="pointer-events-none absolute left-1/2 top-0 size-56 -translate-x-1/2 rounded-full bg-emerald-200/50 blur-[70px]" />
            <span className="success-pop relative mx-auto grid size-20 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/25">
              <Check className="size-9" strokeWidth={3} />
            </span>
            <h2 className="relative mt-6 text-2xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-3xl">
              Siap lanjut seleksi, {applicant.fullName.split(" ")[0]}!
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
              Simpan jadwal ini dan pastikan kamu hadir tepat waktu. Detail
              seleksi juga dapat dibuka kembali dari Dashboard Camaba.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-6 rounded-[24px] border border-blue-100 bg-blue-50 p-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-700">
                Seleksi Tes Potensi Akademik
              </p>
              <h3 className="mt-2 text-2xl font-black tracking-[-0.04em] text-slate-950">
                {dateFormatter.format(selectionDate)}
              </h3>
              <div className="mt-4 grid gap-4 border-t border-blue-100 pt-4 sm:grid-cols-2">
                <ScheduleDetail
                  icon={<MapPin className="size-4" />}
                  label="Mode Seleksi"
                  value="Online melalui Dashboard PMB"
                />
                <ScheduleDetail
                  icon={<ShieldCheck className="size-4" />}
                  label="Sesi"
                  value={selection.studySystem}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <SuccessDetail
                icon={<IdCard className="size-5" />}
                label="Nomor Pendaftaran"
                value={applicant.applicantNumber ?? formSubmission.applicantNumber}
              />
              <SuccessDetail
                icon={<FileCheck2 className="size-5" />}
                label="Nomor Formulir"
                value={formSubmission.submissionNumber}
              />
              <SuccessDetail
                icon={<CalendarCheck className="size-5" />}
                label="Tanggal Submit"
                value={dateFormatter.format(
                  new Date(formSubmission.submittedAt),
                )}
              />
              <SuccessDetail
                icon={<ShieldCheck className="size-5" />}
                label="Status PMB"
                value={formSubmission.status}
              />
            </div>

            <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
              <p className="text-sm font-bold text-blue-900">Persiapan tes</p>
              <p className="mt-1.5 text-xs leading-5 text-blue-800">
                Siapkan koneksi internet stabil, perangkat dengan kamera aktif,
                dan kartu identitas. Masuk ke dashboard minimal 15 menit sebelum
                jadwal seleksi dimulai.
              </p>
            </div>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 sm:w-auto"
            >
              Kembali ke Dashboard
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>
    </PmbFlowShell>
  );
}

function SuccessDetail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-blue-700 shadow-sm">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-slate-400">{label}</p>
        <p className="mt-1 text-sm font-extrabold leading-5 text-slate-900">
          {value}
        </p>
      </div>
    </div>
  );
}

function ScheduleDetail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-blue-700">{icon}</span>
      <div>
        <p className="text-[11px] font-semibold text-blue-700/70">{label}</p>
        <p className="mt-0.5 text-sm font-extrabold leading-5 text-slate-950">
          {value}
        </p>
      </div>
    </div>
  );
}
