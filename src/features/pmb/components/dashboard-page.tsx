"use client";

import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  GraduationCap,
  IdCard,
  MapPin,
  UserRound,
  ReceiptText,
  Route,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useState } from "react";
import { toast } from "sonner";
import { PmbFlowShell } from "@/features/pmb/components/pmb-flow-shell";
import {
  StudyProgramDialog,
  type StudySelectionDialogValues,
} from "@/features/pmb/components/study-program-dialog";
import { usePmbRegistration } from "@/features/pmb/context/pmb-registration-provider";
import { usePmbDashboard } from "@/features/pmb/hooks/use-pmb-dashboard";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";
import { useRegistrationReferenceOptions } from "@/features/pmb/hooks/use-pmb-references";
import { hasStudyProgramSelection } from "@/features/pmb/utils/registration-flow";
import { resolveStudySelection } from "@/features/pmb/utils/study-selection";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function DashboardPage() {
  const router = useRouter();

  const {
    selection,
    applicant,
    payment,
    formSubmission,
    isReady,
    setSelection,
  } = usePmbRegistration();

  const [selectionDialogOpen, setSelectionDialogOpen] = useState(false);

  const paymentStatus = payment.receipt
    ? "paid"
    : payment.virtualAccount
      ? "generated"
      : "unpaid";

  const { data } = usePmbDashboard({
    paymentStatus,
    formSubmitted: Boolean(formSubmission),
  });

  const { data: landingData } = usePmbLanding();
  const { data: referenceOptions } = useRegistrationReferenceOptions();

  useEffect(() => {
    if (!isReady) {
      return;
    }

    if (!hasStudyProgramSelection(selection)) {
      router.replace("/pendaftaran/pilih-program");
    } else if (!applicant) {
      router.replace("/pendaftaran/registrasi");
    }
  }, [applicant, isReady, router, selection]);

  if (
    !isReady ||
    !hasStudyProgramSelection(selection) ||
    !applicant ||
    !data ||
    !referenceOptions
  ) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f8fd]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  const firstName = applicant.fullName.split(" ")[0];

  const registeredAt = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(applicant.registeredAt));

  function updateStudyProgram(values: StudySelectionDialogValues) {
    if (!landingData || !referenceOptions || !selection || formSubmission) {
      return;
    }
    const nextSelection = resolveStudySelection(landingData, values.programId);
    const admissionPath = referenceOptions.admissionPaths.find(
      (path) => path.id === values.admissionPathId,
    );

    const studySystem = referenceOptions.studySystems.find(
      (system) => system.id === values.studySystemId,
    );

    if (!nextSelection) {
      toast.error("Program studi belum berhasil dipilih.");
      return;
    }

    if (!admissionPath) {
      toast.error("Jalur masuk belum berhasil dipilih.");
      return;
    }

    if (!studySystem) {
      toast.error("Sistem kuliah belum berhasil dipilih.");
      return;
    }
    setSelection({
      ...nextSelection,
      studySystemId: studySystem.id,
      studySystem: studySystem.name,
      admissionPathId: admissionPath.id,
      admissionPathName: admissionPath.name,
      admissionPathDescription: admissionPath.description,
    });
    setSelectionDialogOpen(false);
    toast.success("Pilihan program studi berhasil diperbarui.");
  }

  return (
    <PmbFlowShell
      authenticatedArea
      currentStep={3}
      eyebrow="Tahap 3 dari 5"
      title={`Selamat datang, ${firstName}!`}
      description="Akunmu sudah aktif. Pantau progres, periksa pilihan studi, dan lanjutkan setiap tahap penerimaan dari dashboard ini."
    >
      <section className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="grid gap-5 md:grid-cols-3">
          <StatusCard
            label="Status pendaftaran"
            value={data.applicationStatus}
            description={
              formSubmission ? "Jadwal seleksi tersedia" : "Perlu tindakanmu"
            }
            icon={
              formSubmission ? (
                <CheckCircle2 className="size-5" />
              ) : (
                <Clock3 className="size-5" />
              )
            }
            tone={formSubmission ? "emerald" : "amber"}
          />
          {formSubmission && applicant.applicantNumber ? (
            <StatusCard
              label="Nomor pendaftaran"
              value={applicant.applicantNumber}
              description="Diterbitkan setelah formulir lengkap dikirim"
              icon={<IdCard className="size-5" />}
              tone="blue"
            />
          ) : (
            <StatusCard
              label="Status akun"
              value="Akun Camaba aktif"
              description={`Dibuat ${registeredAt}`}
              icon={<UserRound className="size-5" />}
              tone="blue"
            />
          )}
          <StatusCard
            label="Biaya pendaftaran"
            value={currencyFormatter.format(selection.registrationFee)}
            description={data.paymentStatus}
            icon={<ReceiptText className="size-5" />}
            tone="cyan"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
                  Progres PMB
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
                  Perjalananmu menuju kampus.
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  Tahap yang sedang aktif ditandai agar kamu tahu apa yang harus
                  dilakukan berikutnya.
                </p>
              </div>
            </div>

            <ol className="mt-7 grid gap-0 sm:grid-cols-2">
              {data.processSteps.map((step, index) => {
                const isCompleted = step.status === "completed";
                const isCurrent = step.status === "current";

                return (
                  <li
                    key={step.id}
                    className={`relative flex gap-3 border-slate-100 pb-6 ${
                      index % 2 === 0 ? "sm:pr-5" : "sm:pl-5"
                    }`}
                  >
                    <span
                      className={`relative z-10 mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border-2 ${
                        isCompleted
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : isCurrent
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-300"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="size-4" />
                      ) : isCurrent ? (
                        <Clock3 className="size-3.5" />
                      ) : (
                        <Circle className="size-2.5 fill-current" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p
                          className={`text-sm font-bold ${
                            isCurrent ? "text-blue-700" : "text-slate-900"
                          }`}
                        >
                          {step.label}
                        </p>
                        {isCurrent && (
                          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-blue-700">
                            Sekarang
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="space-y-5 lg:sticky lg:top-6">
            <aside className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(30,64,110,0.1)]">
              <div className="bg-[#0a57c7] px-6 py-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100">
                  Pilihanmu
                </p>
                <h2 className="mt-2 text-xl font-bold tracking-[-0.03em]">
                  Universitas Arunika
                </h2>
              </div>
              <div className="space-y-4 p-5">
                <DashboardDetail
                  icon={<GraduationCap className="size-4" />}
                  label="Jenjang"
                  value={selection.level}
                />
                <DashboardDetail
                  icon={<GraduationCap className="size-4" />}
                  label="Fakultas"
                  value={selection.faculty}
                />
                <DashboardDetail
                  icon={<GraduationCap className="size-4" />}
                  label="Program Studi"
                  value={selection.programName}
                />
                <DashboardDetail
                  icon={<CalendarDays className="size-4" />}
                  label="Gelombang"
                  value={selection.waveName}
                />
                <DashboardDetail
                  icon={<MapPin className="size-4" />}
                  label="Sistem Kuliah"
                  value={selection.studySystem}
                />
                <DashboardDetail
                  icon={<Route className="size-4" />}
                  label="Jalur Masuk"
                  value={selection.admissionPathName}
                />
                <button
                  type="button"
                  disabled={Boolean(formSubmission)}
                  onClick={() => setSelectionDialogOpen(true)}
                  className="min-h-11 w-full rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                >
                  {formSubmission
                    ? "Pilihan sudah terkunci"
                    : "Ubah pilihan studi"}
                </button>
                {formSubmission && (
                  <p className="text-[11px] leading-4 text-slate-400">
                    Pilihan dikunci setelah formulir pendaftaran dikirim.
                  </p>
                )}
              </div>
            </aside>

            <aside className="rounded-[28px] border border-blue-100 bg-blue-50 p-6">
              <div className="flex items-center gap-2 text-blue-700">
                <CheckCircle2 className="size-5" />
                <p className="text-xs font-extrabold uppercase tracking-[0.14em]">
                  Langkah berikutnya
                </p>
              </div>
              <p className="mt-4 text-sm font-bold leading-6 text-slate-900">
                {data.nextAction}
              </p>
              <button
                type="button"
                onClick={() =>
                  router.push(
                    formSubmission
                      ? "/dashboard/jadwal-seleksi"
                      : payment.receipt
                        ? "/dashboard/formulir"
                        : "/dashboard/pembayaran",
                  )
                }
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-default disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none disabled:hover:translate-y-0"
              >
                {formSubmission
                  ? "Lihat jadwal seleksi"
                  : payment.receipt
                    ? "Lengkapi formulir"
                    : payment.virtualAccount
                      ? "Lihat tagihan"
                      : "Lanjutkan pembayaran"}
                {!formSubmission && <ArrowRight className="size-4" />}
              </button>
            </aside>
          </div>
        </div>
      </section>
      {landingData && selectionDialogOpen && (
        <StudyProgramDialog
          open
          currentSelection={selection}
          programs={landingData.programs}
          resetsProgress={Boolean(payment.virtualAccount || payment.receipt)}
          onClose={() => setSelectionDialogOpen(false)}
          onConfirm={updateStudyProgram}
        />
      )}
    </PmbFlowShell>
  );
}

function StatusCard({
  label,
  value,
  description,
  icon,
  tone,
}: {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  tone: "amber" | "blue" | "cyan" | "emerald";
}) {
  const toneClassName = {
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-blue-50 text-blue-700",
    cyan: "bg-cyan-50 text-cyan-700",
    emerald: "bg-emerald-50 text-emerald-700",
  }[tone];

  return (
    <article className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_12px_38px_rgba(30,64,110,0.05)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
            {label}
          </p>
          <p className="mt-2 text-base font-extrabold leading-6 tracking-[-0.025em] text-slate-950 sm:text-lg">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        </div>
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-2xl ${toneClassName}`}
        >
          {icon}
        </span>
      </div>
    </article>
  );
}

function DashboardDetail({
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
      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
        {icon}
      </span>
      <div>
        <p className="text-[11px] font-semibold text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm font-bold leading-5 text-slate-900">
          {value || "Belum tersedia"}
        </p>
      </div>
    </div>
  );
}
