"use client";

import {
  BookOpen,
  Building2,
  Check,
  ChevronRight,
  GraduationCap,
  Info,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { PmbFlowShell } from "@/features/pmb/components/pmb-flow-shell";
import { SelectionSummaryCard } from "@/features/pmb/components/selection-summary-card";
import { usePmbRegistration } from "@/features/pmb/context/pmb-registration-provider";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";
import {
  getFaculties,
  getPrograms,
  getStudyLevels,
  resolveStudySelection,
} from "@/features/pmb/utils/study-selection";

export function ProgramSelectionPage({
  initialProgramId,
}: {
  initialProgramId?: string;
}) {
  const router = useRouter();
  const { data } = usePmbLanding();
  const { selection, isReady, setSelection } = usePmbRegistration();
  const initialized = useRef(false);
  const [level, setLevel] = useState("");
  const [faculty, setFaculty] = useState("");
  const [programId, setProgramId] = useState("");

  const levels = useMemo(() => (data ? getStudyLevels(data) : []), [data]);
  const faculties = useMemo(
    () => (data && level ? getFaculties(data, level) : []),
    [data, level],
  );
  const programs = useMemo(
    () =>
      data && level && faculty ? getPrograms(data, level, faculty) : [],
    [data, faculty, level],
  );
  const selectedStudy = useMemo(
    () =>
      data && programId ? resolveStudySelection(data, programId) : null,
    [data, programId],
  );

  useEffect(() => {
    if (!data || !isReady || initialized.current) {
      return;
    }

    initialized.current = true;
    const initializationTimer = window.setTimeout(() => {
      const initialSelection =
        (initialProgramId
          ? resolveStudySelection(data, initialProgramId)
          : null) ?? selection;

      if (initialSelection) {
        setLevel(initialSelection.level);
        setFaculty(initialSelection.faculty);
        setProgramId(initialSelection.programId);
      } else {
        const firstLevel = getStudyLevels(data)[0] ?? "";
        const firstFaculty = firstLevel
          ? getFaculties(data, firstLevel)[0] ?? ""
          : "";
        setLevel(firstLevel);
        setFaculty(firstFaculty);
      }
    }, 0);

    return () => window.clearTimeout(initializationTimer);
  }, [data, initialProgramId, isReady, selection]);

  function handleLevelChange(nextLevel: string) {
    if (!data) {
      return;
    }

    setLevel(nextLevel);
    setFaculty(getFaculties(data, nextLevel)[0] ?? "");
    setProgramId("");
  }

  function handleFacultyChange(nextFaculty: string) {
    setFaculty(nextFaculty);
    setProgramId("");
  }

  function continueRegistration() {
    if (!selectedStudy) {
      return;
    }

    setSelection(selectedStudy);
    router.push("/pendaftaran/registrasi");
  }

  if (!data) {
    return null;
  }

  return (
    <PmbFlowShell
      currentStep={1}
      eyebrow="Tahap 1 dari 3"
      title="Pilih jalan yang paling sesuai untukmu."
      description="Mulai dari jenjang, lanjutkan ke fakultas, lalu tentukan program studi. Pilihan ini masih dapat diubah pada langkah berikutnya."
    >
      <section className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:px-10">
        <div className="space-y-7">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                <GraduationCap className="size-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
                  01 · Jenjang pendidikan
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
                  Jenjang apa yang ingin kamu tempuh?
                </h2>
              </div>
            </div>

            <div
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
              role="radiogroup"
              aria-label="Pilih jenjang pendidikan"
            >
              {levels.map((item) => {
                const isSelected = level === item;

                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleLevelChange(item)}
                    className={`relative min-h-20 rounded-2xl border px-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50 text-blue-800 shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block text-[11px] font-semibold text-slate-400">
                      Jenjang
                    </span>
                    <span className="mt-1 block text-xl font-extrabold">
                      {item}
                    </span>
                    {isSelected && (
                      <span className="absolute right-3 top-3 grid size-5 place-items-center rounded-full bg-blue-600 text-white">
                        <Check className="size-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
                <Building2 className="size-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
                  02 · Fakultas
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
                  Pilih lingkungan belajarmu.
                </h2>
              </div>
            </div>

            <div
              className="mt-6 grid gap-3 sm:grid-cols-2"
              role="radiogroup"
              aria-label="Pilih fakultas"
            >
              {faculties.map((item) => {
                const isSelected = faculty === item;
                const programCount = data.programs.filter(
                  (program) =>
                    program.level === level && program.faculty === item,
                ).length;

                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleFacultyChange(item)}
                    className={`flex min-h-20 items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/70"
                        : "border-slate-200 hover:border-blue-200 hover:bg-slate-50"
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-bold text-slate-900">
                        {item}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {programCount} program tersedia
                      </span>
                    </span>
                    <ChevronRight
                      className={`size-4 shrink-0 ${
                        isSelected ? "text-blue-600" : "text-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-700">
                <BookOpen className="size-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
                  03 · Program studi
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
                  Tentukan bidang yang ingin kamu dalami.
                </h2>
              </div>
            </div>

            <div
              className="mt-6 grid gap-3 sm:grid-cols-2"
              role="radiogroup"
              aria-label="Pilih program studi"
            >
              {programs.map((program) => {
                const isSelected = programId === program.id;

                return (
                  <button
                    key={program.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setProgramId(program.id)}
                    className={`relative min-h-40 rounded-2xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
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
                    <span className="mt-5 block text-lg font-bold tracking-[-0.025em] text-slate-950">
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

          <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3.5 text-xs leading-5 text-blue-800">
            <Info className="mt-0.5 size-4 shrink-0" />
            Kamu masih dapat mengubah pilihan program studi sebelum
            menyelesaikan registrasi akun.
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
