import type { ReactNode } from "react";

export const formInputClassName =
  "min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500";

export function FormControl({
  label,
  error,
  helper,
  children,
}: {
  label: string;
  error?: string;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold text-slate-700">
        {label}
      </span>
      {children}
      {error ? (
        <span className="mt-1.5 block text-xs font-medium text-rose-600">
          {error}
        </span>
      ) : helper ? (
        <span className="mt-1.5 block text-[11px] leading-4 text-slate-400">
          {helper}
        </span>
      ) : null}
    </label>
  );
}

export function FormStepActions({
  onBack,
  isSaving,
  nextLabel = "Simpan & Lanjutkan",
}: {
  onBack?: () => void;
  isSaving: boolean;
  nextLabel?: string;
}) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          disabled={isSaving}
          className="min-h-11 rounded-xl px-5 text-sm font-bold text-slate-500 transition-colors hover:bg-slate-50 hover:text-blue-700 disabled:opacity-50"
        >
          Kembali
        </button>
      ) : (
        <span />
      )}
      <button
        type="submit"
        disabled={isSaving}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-wait disabled:bg-blue-400 disabled:hover:translate-y-0"
      >
        {isSaving && (
          <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        )}
        {isSaving ? "Menyimpan draft..." : nextLabel}
      </button>
    </div>
  );
}
