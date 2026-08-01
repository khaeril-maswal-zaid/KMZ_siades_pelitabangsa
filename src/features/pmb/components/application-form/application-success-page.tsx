"use client";

import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileCheck2,
  IdCard,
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
  const { applicant, formSubmission, isReady } = usePmbRegistration();

  useEffect(() => {
    if (isReady && (!applicant || !formSubmission)) {
      router.replace("/camaba/dashboard");
    }
  }, [applicant, formSubmission, isReady, router]);

  if (!isReady || !applicant || !formSubmission) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f8fd]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  return (
    <PmbFlowShell
      currentStep={5}
      eyebrow="Formulir terkirim"
      title="Formulir berhasil dikirim."
      description="Data pendaftaranmu sudah kami terima dan akan memasuki proses verifikasi administrasi."
    >
      <section className="mx-auto max-w-[820px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="overflow-hidden rounded-[32px] border border-emerald-200 bg-white shadow-[0_24px_70px_rgba(30,64,110,0.1)]">
          <div className="relative overflow-hidden bg-emerald-50 px-6 py-10 text-center sm:px-10">
            <div className="pointer-events-none absolute left-1/2 top-0 size-56 -translate-x-1/2 rounded-full bg-emerald-200/50 blur-[70px]" />
            <span className="success-pop relative mx-auto grid size-20 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/25">
              <Check className="size-9" strokeWidth={3} />
            </span>
            <h2 className="relative mt-6 text-2xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-3xl">
              Terima kasih, {applicant.fullName.split(" ")[0]}!
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
              Seluruh bagian formulir telah lengkap. Kamu tidak perlu mengirim
              ulang data selama proses verifikasi berlangsung.
            </p>
          </div>

          <div className="p-6 sm:p-8">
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
              <p className="text-sm font-bold text-blue-900">
                Apa yang terjadi selanjutnya?
              </p>
              <p className="mt-1.5 text-xs leading-5 text-blue-800">
                Tim PMB akan memeriksa kelengkapan administrasi. Perubahan
                status dan informasi berikutnya akan tampil di Dashboard
                Camaba.
              </p>
            </div>

            <button
              type="button"
              onClick={() => router.push("/camaba/dashboard")}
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
