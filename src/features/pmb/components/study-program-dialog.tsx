"use client";

import { AlertTriangle, Check, GraduationCap, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { StudyProgram } from "@/features/pmb/types/pmb.types";

export function StudyProgramDialog({
  open,
  currentProgramId,
  programs,
  resetsProgress,
  onClose,
  onConfirm,
}: {
  open: boolean;
  currentProgramId: string;
  programs: StudyProgram[];
  resetsProgress: boolean;
  onClose: () => void;
  onConfirm: (programId: string) => void;
}) {
  const [programId, setProgramId] = useState(currentProgramId);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [currentProgramId, onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] grid place-items-end bg-slate-950/45 p-0 backdrop-blur-sm sm:place-items-center sm:p-6">
      <button
        type="button"
        aria-label="Tutup dialog ubah program studi"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="study-dialog-title"
        className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[30px] bg-white shadow-[0_30px_90px_rgba(15,23,42,0.28)] sm:max-w-2xl sm:rounded-[30px]"
      >
        <header className="flex items-start justify-between gap-5 border-b border-slate-100 px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex items-start gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
              <GraduationCap className="size-5" />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-600">
                Pengaturan pilihan
              </p>
              <h2
                id="study-dialog-title"
                className="mt-1 text-xl font-bold tracking-[-0.03em] text-slate-950"
              >
                Ubah program studi
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Jenjang dan fakultas akan mengikuti program secara otomatis.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Tutup"
            className="grid size-9 shrink-0 place-items-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="size-4" />
          </button>
        </header>

        <div className="overflow-y-auto px-5 py-5 sm:px-7">
          {resetsProgress && programId !== currentProgramId && (
            <div className="mb-4 flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-700" />
              Mengubah program akan membuat pembayaran dan draft formulir
              dimulai kembali agar datanya tetap sesuai pilihan baru.
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup">
            {programs.map((program) => {
              const selected = program.id === programId;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setProgramId(program.id)}
                  className={`relative rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    selected
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-blue-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-lg bg-white px-2 py-1 text-[9px] font-extrabold text-slate-500 shadow-sm">
                      {program.level}
                    </span>
                    <span
                      className={`grid size-5 place-items-center rounded-full ${
                        selected
                          ? "bg-blue-600 text-white"
                          : "border border-slate-200 text-transparent"
                      }`}
                    >
                      <Check className="size-3" />
                    </span>
                  </div>
                  <p className="mt-3 text-[9px] font-extrabold uppercase tracking-[0.1em] text-blue-600">
                    {program.faculty}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-slate-950">
                    {program.name}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <footer className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-xl px-5 text-sm font-bold text-slate-500 transition-colors hover:bg-white hover:text-slate-800"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={!programId || programId === currentProgramId}
            onClick={() => onConfirm(programId)}
            className="min-h-11 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
          >
            Simpan pilihan baru
          </button>
        </footer>
      </section>
    </div>
  );
}
