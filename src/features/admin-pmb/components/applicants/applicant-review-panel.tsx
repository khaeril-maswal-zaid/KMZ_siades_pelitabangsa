"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  LoaderCircle,
  MessageSquareWarning,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useApplicantReview } from "@/features/admin-pmb/hooks/use-admin-data";
import {
  reviewDecisionSchema,
  type ReviewDecisionValues,
} from "@/features/admin-pmb/schemas/admin.schema";
import type { AdminApplicant } from "@/features/admin-pmb/types/admin.types";

const reviewChecklist = [
  { id: "identity", label: "Identitas sesuai data formulir" },
  { id: "education", label: "Data pendidikan dapat diverifikasi" },
  { id: "documents", label: "Dokumen wajib lengkap dan terbaca" },
  { id: "payment", label: "Pembayaran terkonfirmasi" },
];

export function ApplicantReviewPanel({
  applicant,
}: {
  applicant: AdminApplicant;
}) {
  const [decisionMode, setDecisionMode] = useState<
    "approve" | "revision" | null
  >(null);
  const review = useApplicantReview();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ReviewDecisionValues>({
    resolver: zodResolver(reviewDecisionSchema),
    mode: "onChange",
    defaultValues: { decision: "approve", note: "", checklist: [] },
  });

  function chooseDecision(decision: "approve" | "revision") {
    setDecisionMode(decision);
    setValue("decision", decision);
    setValue("checklist", []);
    setValue("note", "");
  }

  function closeDecision() {
    setDecisionMode(null);
    reset();
  }

  async function submit(values: ReviewDecisionValues) {
    try {
      await review.mutateAsync({
        applicantId: applicant.id,
        ...values,
      });
      toast.success(
        values.decision === "approve"
          ? "Administrasi disetujui dan pendaftar masuk tahap seleksi."
          : "Permintaan revisi berhasil dikirim kepada pendaftar.",
      );
      closeDecision();
    } catch {
      toast.error("Keputusan belum tersimpan. Silakan coba kembali.");
    }
  }

  const reviewCompleted =
    applicant.status === "Terverifikasi" ||
    applicant.status === "Lulus Seleksi";

  return (
    <aside className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_55px_rgba(30,64,110,0.09)]">
      <div className="bg-[#0a57c7] px-5 py-5 text-white">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-white/15">
            <BadgeCheck className="size-4.5" />
          </span>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-100">
              Decision Center
            </p>
            <h2 className="mt-1 text-base font-extrabold">
              Keputusan administrasi
            </h2>
          </div>
        </div>
      </div>

      <div className="p-5">
        {reviewCompleted ? (
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center">
            <span className="mx-auto grid size-11 place-items-center rounded-full bg-emerald-500 text-white">
              <Check className="size-5" strokeWidth={3} />
            </span>
            <p className="mt-3 text-sm font-extrabold text-emerald-900">
              Administrasi terverifikasi
            </p>
            <p className="mt-1.5 text-xs leading-5 text-emerald-800">
              Pendaftar sudah masuk ke tahap seleksi. Tidak ada tindakan review
              yang diperlukan.
            </p>
          </div>
        ) : !decisionMode ? (
          <>
            <p className="text-xs leading-5 text-slate-500">
              Pastikan identitas, dokumen, dan pembayaran sudah sesuai sebelum
              membuat keputusan.
            </p>
            <div className="mt-5 grid gap-3">
              <button
                type="button"
                onClick={() => chooseDecision("approve")}
                className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-emerald-600 px-4 text-left text-white shadow-lg shadow-emerald-600/15 transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                <span className="flex items-center gap-3">
                  <CheckCircle2 className="size-5" />
                  <span>
                    <span className="block text-sm font-extrabold">
                      Setujui Administrasi
                    </span>
                    <span className="mt-0.5 block text-[10px] text-emerald-100">
                      Lanjutkan ke tahap seleksi
                    </span>
                  </span>
                </span>
                <Check className="size-4 opacity-70" />
              </button>
              <button
                type="button"
                onClick={() => chooseDecision("revision")}
                className="flex min-h-14 items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 text-left text-amber-900 transition-all hover:-translate-y-0.5 hover:bg-amber-100"
              >
                <MessageSquareWarning className="size-5" />
                <span>
                  <span className="block text-sm font-extrabold">
                    Minta Revisi
                  </span>
                  <span className="mt-0.5 block text-[10px] text-amber-700">
                    Kembalikan dengan catatan jelas
                  </span>
                </span>
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit(submit)} noValidate>
            <button
              type="button"
              onClick={closeDecision}
              className="mb-4 inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-400 hover:text-blue-700"
            >
              <ChevronLeft className="size-3.5" /> Ganti keputusan
            </button>

            <div
              className={`rounded-2xl p-4 ${
                decisionMode === "approve"
                  ? "bg-emerald-50"
                  : "bg-amber-50"
              }`}
            >
              <p
                className={`text-xs font-extrabold ${
                  decisionMode === "approve"
                    ? "text-emerald-900"
                    : "text-amber-900"
                }`}
              >
                {decisionMode === "approve"
                  ? "Checklist persetujuan"
                  : "Catatan revisi"}
              </p>

              {decisionMode === "approve" && (
                <div className="mt-3 space-y-2.5">
                  {reviewChecklist.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-white/70 px-3 py-2.5 text-xs font-semibold leading-5 text-slate-700"
                    >
                      <input
                        {...register("checklist")}
                        type="checkbox"
                        value={item.id}
                        className="mt-0.5 size-4 shrink-0 accent-emerald-600"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              )}

              <label className="mt-4 block">
                <span className="mb-2 block text-[10px] font-bold text-slate-600">
                  {decisionMode === "approve"
                    ? "Catatan internal (opsional)"
                    : "Alasan revisi"}
                </span>
                <textarea
                  {...register("note")}
                  className="min-h-28 w-full resize-y rounded-xl border border-white bg-white px-3 py-3 text-xs leading-5 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  placeholder={
                    decisionMode === "approve"
                      ? "Tambahkan catatan bila diperlukan..."
                      : "Jelaskan data atau dokumen yang harus diperbaiki..."
                  }
                />
              </label>
            </div>

            {(errors.checklist || errors.note) && (
              <p className="mt-2 text-xs font-medium leading-5 text-rose-600">
                {errors.checklist?.message ?? errors.note?.message}
              </p>
            )}

            <button
              type="submit"
              disabled={review.isPending}
              className={`mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0 ${
                decisionMode === "approve"
                  ? "bg-emerald-600 shadow-emerald-600/15 hover:bg-emerald-700"
                  : "bg-amber-600 shadow-amber-600/15 hover:bg-amber-700"
              }`}
            >
              {review.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : decisionMode === "approve" ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <Send className="size-4" />
              )}
              {review.isPending
                ? "Menyimpan keputusan..."
                : decisionMode === "approve"
                  ? "Konfirmasi Persetujuan"
                  : "Kirim Permintaan Revisi"}
            </button>
          </form>
        )}
      </div>
    </aside>
  );
}
