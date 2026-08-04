"use client";

import {
  BadgeCheck,
  FileText,
  GraduationCap,
  IdCard,
  MapPin,
  Route,
  Save,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/context/auth-provider";
import { AddressStep } from "@/features/pmb/components/application-form/address-step";
import { ApplicationFormStepper } from "@/features/pmb/components/application-form/application-form-stepper";
import { ConfirmationStep } from "@/features/pmb/components/application-form/confirmation-step";
import { EducationStep } from "@/features/pmb/components/application-form/education-step";
import { PersonalStep } from "@/features/pmb/components/application-form/personal-step";
import { PmbFlowShell } from "@/features/pmb/components/pmb-flow-shell";
import { usePmbRegistration } from "@/features/pmb/context/pmb-registration-provider";
import {
  useSaveApplicationDraft,
  useSubmitApplicationForm,
} from "@/features/pmb/hooks/use-application-form";
import type {
  AddressData,
  ApplicationFormDraft,
  EducationData,
  PersonalData,
} from "@/features/pmb/types/application-form.types";
import { hasStudyProgramSelection } from "@/features/pmb/utils/registration-flow";

const savedDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function ApplicationFormPage() {
  const router = useRouter();
  const { isAuthenticated, isReady: isAuthReady } = useAuth();
  const {
    selection,
    applicant,
    payment,
    formSubmission,
    isReady,
  } = usePmbRegistration();

  useEffect(() => {
    if (!isAuthReady || !isReady) {
      return;
    }

    if (!isAuthenticated) {
      router.replace("/pendaftaran/login");
    } else if (!applicant || !hasStudyProgramSelection(selection)) {
      router.replace("/dashboard");
    } else if (!payment.receipt) {
      router.replace("/dashboard/pembayaran");
    } else if (formSubmission) {
      router.replace("/dashboard/jadwal-seleksi");
    }
  }, [
    applicant,
    formSubmission,
    isAuthenticated,
    isAuthReady,
    isReady,
    payment.receipt,
    router,
    selection,
  ]);

  if (
    !isAuthReady ||
    !isReady ||
    !isAuthenticated ||
    !hasStudyProgramSelection(selection) ||
    !applicant ||
    !payment.receipt ||
    formSubmission
  ) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f8fd]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  return <ApplicationFormWorkspace />;
}

function ApplicationFormWorkspace() {
  const router = useRouter();
  const {
    selection,
    applicant,
    formDraft,
    setFormDraft,
    submitApplication,
  } = usePmbRegistration();
  const saveDraft = useSaveApplicationDraft();
  const submitForm = useSubmitApplicationForm();
  const [currentStep, setCurrentStep] = useState(formDraft.lastStep);

  if (!selection || !applicant) {
    return null;
  }
  const accountId = applicant.accountId;
  async function persistDraft(
    nextStep: number,
    nextDraft: ApplicationFormDraft,
  ) {
    try {
      const savedDraft = await saveDraft.mutateAsync({
        ...nextDraft,
        lastStep: nextStep,
      });
      setFormDraft(savedDraft);
      setCurrentStep(nextStep);
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast.success("Draft formulir tersimpan otomatis.");
    } catch {
      toast.error("Draft belum tersimpan. Silakan coba kembali.");
    }
  }

  function savePersonal(values: PersonalData) {
    void persistDraft(2, { ...formDraft, personal: values });
  }

  function saveAddress(values: AddressData, nextStep: number) {
    void persistDraft(nextStep, { ...formDraft, address: values });
  }

  function saveEducation(values: EducationData, nextStep: number) {
    void persistDraft(nextStep, { ...formDraft, education: values });
  }

  async function handleSubmit() {
    try {
      const submission = await submitForm.mutateAsync({
        accountId,
        draft: formDraft,
      });
      submitApplication(submission);
      toast.success("Formulir pendaftaran berhasil dikirim.");
      router.push("/dashboard/jadwal-seleksi");
    } catch {
      toast.error("Formulir belum berhasil dikirim. Silakan coba kembali.");
    }
  }

  return (
    <PmbFlowShell
      authenticatedArea
      currentStep={5}
      eyebrow="Tahap 5 dari 5"
      title="Lengkapi formulir pendaftaran."
      description="Isi setiap bagian secara bertahap. Draft tersimpan otomatis saat kamu berpindah langkah."
    >
      <section className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:px-10">
        <div className="space-y-5">
          <div className="rounded-[24px] border border-slate-200 bg-white px-4 py-5 shadow-[0_12px_38px_rgba(30,64,110,0.05)] sm:px-7">
            <ApplicationFormStepper currentStep={currentStep} />
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            {currentStep === 1 && (
              <PersonalStep
                defaultValues={formDraft.personal}
                applicantName={applicant.fullName}
                onNext={savePersonal}
                isSaving={saveDraft.isPending}
              />
            )}
            {currentStep === 2 && (
              <AddressStep
                citizenship={formDraft.personal.citizenship}
                defaultValues={formDraft.address}
                onNext={(values) => saveAddress(values, 3)}
                onBack={(values) => saveAddress(values, 1)}
                isSaving={saveDraft.isPending}
              />
            )}
            {currentStep === 3 && (
              <EducationStep
                citizenship={formDraft.personal.citizenship}
                defaultValues={formDraft.education}
                onNext={(values) => saveEducation(values, 4)}
                onBack={(values) => saveEducation(values, 2)}
                isSaving={saveDraft.isPending}
              />
            )}
            {currentStep === 4 && (
              <ConfirmationStep
                draft={formDraft}
                onBack={() => void persistDraft(3, formDraft)}
                onSubmit={() => void handleSubmit()}
                isSubmitting={submitForm.isPending}
              />
            )}
          </div>
        </div>

        <div className="space-y-5 lg:sticky lg:top-6">
          <aside className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(30,64,110,0.09)]">
            <div className="bg-[#0a57c7] px-6 py-6 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100">
                Formulir Camaba
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-[-0.03em]">
                {applicant.fullName}
              </h2>
            </div>
            <div className="space-y-4 p-5">
              <SidebarDetail
                icon={<IdCard className="size-4" />}
                label="Akun Camaba"
                value={applicant.email}
              />
              <SidebarDetail
                icon={<GraduationCap className="size-4" />}
                label="Program Studi"
                value={`${selection.level} - ${selection.programName}`}
              />
              <SidebarDetail
                icon={<MapPin className="size-4" />}
                label="Sistem Kuliah"
                value={selection.studySystem}
              />
              <SidebarDetail
                icon={<Route className="size-4" />}
                label="Jalur Masuk"
                value={selection.admissionPathName}
              />
              <SidebarDetail
                icon={<BadgeCheck className="size-4" />}
                label="Status Pembayaran"
                value="Pembayaran Berhasil"
              />
            </div>
          </aside>

          <aside className="rounded-[24px] border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-center gap-2 text-blue-700">
              <Save className="size-4" />
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em]">
                Auto Save Draft
              </p>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-600">
              {formDraft.updatedAt
                ? `Terakhir tersimpan ${savedDateFormatter.format(
                    new Date(formDraft.updatedAt),
                  )}`
                : "Draft akan tersimpan saat kamu melanjutkan ke langkah berikutnya."}
            </p>
          </aside>

          <aside className="rounded-[24px] border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-slate-900">
              <ShieldCheck className="size-4 text-emerald-600" />
              <p className="text-xs font-bold">Data terlindungi</p>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Pastikan data sesuai dokumen resmi. Kamu masih dapat
              memperbaikinya sebelum formulir dikirim.
            </p>
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 transition-colors hover:border-blue-200 hover:text-blue-700"
            >
              <FileText className="size-3.5" />
              Kembali ke Dashboard
            </button>
          </aside>
        </div>
      </section>
    </PmbFlowShell>
  );
}

function SidebarDetail({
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
          {value}
        </p>
      </div>
    </div>
  );
}
