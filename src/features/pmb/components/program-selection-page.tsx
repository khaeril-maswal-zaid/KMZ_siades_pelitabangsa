"use client";

import { Check, GraduationCap, Info, PencilLine } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { PmbFlowShell } from "@/features/pmb/components/pmb-flow-shell";
import { SelectionSummaryCard } from "@/features/pmb/components/selection-summary-card";
import { usePmbRegistration } from "@/features/pmb/context/pmb-registration-provider";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";
import { resolveStudySelection } from "@/features/pmb/utils/study-selection";

export function ProgramSelectionPage({
  initialProgramId,
}: {
  initialProgramId?: string;
}) {
  const router = useRouter();
  const { data } = usePmbLanding();
  const { selection, isReady, setSelection } = usePmbRegistration();
  const [changedProgramId, setChangedProgramId] = useState<string | null>(null);
  const [isChangingProgram, setIsChangingProgram] = useState(false);

  const initialSelection = useMemo(
    () =>
      data
        ? (initialProgramId
            ? resolveStudySelection(data, initialProgramId)
            : null) ?? selection
        : null,
    [data, initialProgramId, selection],
  );
  const programId = changedProgramId ?? initialSelection?.programId ?? "";

  const selectedStudy = useMemo(
    () =>
      data && programId ? resolveStudySelection(data, programId) : null,
    [data, programId],
  );

  function continueRegistration() {
    if (!selectedStudy) {
      return;
    }

    setSelection(selectedStudy);
    router.push("/pendaftaran/registrasi");
  }

  if (!data || !isReady) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f8fd]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  return (
    <PmbFlowShell
      currentStep={1}
      eyebrow="Tahap 1 dari 5"
      title="Konfirmasi program studimu."
      description="Pilihan dari halaman utama sudah kami bawa ke sini. Kamu tetap dapat menggantinya sebelum melanjutkan registrasi akun."
    >
      <section className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:px-10">
        <div className="space-y-5">
          {selectedStudy && !isChangingProgram ? (
            <div className="overflow-hidden rounded-[28px] border border-blue-200 bg-white shadow-[0_14px_45px_rgba(30,64,110,0.07)]">
              <div className="border-b border-blue-100 bg-blue-50/80 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-2 text-blue-700">
                  <span className="grid size-6 place-items-center rounded-full bg-blue-600 text-white">
                    <Check className="size-3.5" />
                  </span>
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em]">
                    {changedProgramId
                      ? "Pilihan diperbarui"
                      : initialProgramId
                        ? "Pilihan dari halaman utama"
                        : "Pilihan saat ini"}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-5 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-500">
                      {selectedStudy.level}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-blue-600">
                      {selectedStudy.faculty}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold tracking-[-0.035em] text-slate-950">
                    {selectedStudy.programName}
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Pilihan sudah siap. Kamu dapat langsung melanjutkan
                    registrasi akun.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsChangingProgram(true)}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  <PencilLine className="size-3.5" />
                  Ubah pilihan
                </button>
              </div>
            </div>
          ) : (
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                <GraduationCap className="size-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
                  Program studi
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
                  Pilihan akademikmu.
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  Jenjang dan fakultas mengikuti program studi secara otomatis.
                </p>
              </div>
            </div>

            <div
              className="mt-6 grid gap-3 sm:grid-cols-2"
              role="radiogroup"
              aria-label="Pilih program studi"
            >
              {data.programs.map((program) => {
                const isSelected = programId === program.id;

                return (
                  <button
                    key={program.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setChangedProgramId(program.id);
                      setIsChangingProgram(false);
                    }}
                    className={`relative min-h-44 rounded-2xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/70 shadow-[0_10px_30px_rgba(37,99,235,0.1)]"
                        : "border-slate-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-500">
                        {program.level}
                      </span>
                      <span
                        className={`grid size-6 place-items-center rounded-full border ${
                          isSelected
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-200 text-transparent"
                        }`}
                      >
                        <Check className="size-3.5" />
                      </span>
                    </div>
                    <span className="mt-4 block text-[10px] font-extrabold uppercase tracking-[0.12em] text-blue-600">
                      {program.faculty}
                    </span>
                    <span className="mt-2 block text-lg font-bold tracking-[-0.025em] text-slate-950">
                      {program.name}
                    </span>
                    <span className="mt-2 block text-xs leading-5 text-slate-500">
                      {program.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          )}

          <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3.5 text-xs leading-5 text-blue-800">
            <Info className="mt-0.5 size-4 shrink-0" />
            <span>
              Kamu tidak perlu memilih fakultas secara terpisah. Informasi
              fakultas selalu mengikuti program studi yang dipilih.
            </span>
          </div>
        </div>

        <div className="lg:sticky lg:top-6">
          <SelectionSummaryCard
            selection={selectedStudy}
            waveName={data.activeWave.name}
            registrationFee={data.registrationFee}
            actionLabel="Lanjutkan Registrasi"
            onAction={continueRegistration}
            disabled={!selectedStudy}
          />
        </div>
      </section>
    </PmbFlowShell>
  );
}
