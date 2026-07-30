"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AtSign,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Phone,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { PmbFlowShell } from "@/features/pmb/components/pmb-flow-shell";
import { SelectionSummaryCard } from "@/features/pmb/components/selection-summary-card";
import { usePmbRegistration } from "@/features/pmb/context/pmb-registration-provider";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";
import { useRegisterApplicant } from "@/features/pmb/hooks/use-register-applicant";
import {
  registrationFormSchema,
  type RegistrationFormValues,
} from "@/features/pmb/schemas/registration.schema";
import {
  getFaculties,
  getPrograms,
  getStudyLevels,
  resolveStudySelection,
} from "@/features/pmb/utils/study-selection";
import { auth } from "@/lib/auth";

const inputClassName =
  "min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export function RegistrationPage() {
  const router = useRouter();
  const { data } = usePmbLanding();
  const {
    selection,
    isReady,
    setSelection,
    completeRegistration,
  } = usePmbRegistration();
  const registerApplicant = useRegisterApplicant();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationFormSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      whatsapp: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (isReady && !selection) {
      router.replace("/pendaftaran/pilih-program");
    }
  }, [isReady, router, selection]);

  const levels = useMemo(() => (data ? getStudyLevels(data) : []), [data]);
  const faculties = useMemo(
    () => (data && selection ? getFaculties(data, selection.level) : []),
    [data, selection],
  );
  const programs = useMemo(
    () =>
      data && selection
        ? getPrograms(data, selection.level, selection.faculty)
        : [],
    [data, selection],
  );

  const password = useWatch({ control, name: "password" });
  const passwordScore = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  function updateLevel(level: string) {
    if (!data || !selection) {
      return;
    }

    const faculty = getFaculties(data, level)[0];
    const program = faculty ? getPrograms(data, level, faculty)[0] : null;
    const nextSelection = program
      ? resolveStudySelection(data, program.id)
      : null;

    if (nextSelection) {
      setSelection(nextSelection);
    }
  }

  function updateFaculty(faculty: string) {
    if (!data || !selection) {
      return;
    }

    const program = getPrograms(data, selection.level, faculty)[0];
    const nextSelection = program
      ? resolveStudySelection(data, program.id)
      : null;

    if (nextSelection) {
      setSelection(nextSelection);
    }
  }

  function updateProgram(programId: string) {
    if (!data) {
      return;
    }

    const nextSelection = resolveStudySelection(data, programId);
    if (nextSelection) {
      setSelection(nextSelection);
    }
  }

  async function onSubmit(values: RegistrationFormValues) {
    if (!selection) {
      toast.error("Pilih program studi terlebih dahulu.");
      router.push("/pendaftaran/pilih-program");
      return;
    }

    try {
      const applicant = await registerApplicant.mutateAsync({
        selection,
        account: {
          fullName: values.fullName,
          email: values.email,
          whatsapp: values.whatsapp,
          password: values.password,
        },
      });

      auth.setToken(applicant.token);
      completeRegistration(applicant);
      toast.success("Akun pendaftaran berhasil dibuat.");
      router.push("/camaba/dashboard");
    } catch {
      toast.error("Registrasi belum berhasil. Silakan coba kembali.");
    }
  }

  if (!data || !isReady || !selection) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f8fd]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  return (
    <PmbFlowShell
      currentStep={2}
      eyebrow="Tahap 2 dari 3"
      title="Buat akun pendaftaranmu."
      description="Pastikan pilihan studi sudah benar, lalu isi data akun yang aktif agar seluruh informasi PMB dapat kami sampaikan."
    >
      <section className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:px-10">
        <form
          id="registration-form"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-7"
          noValidate
        >
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                <KeyRound className="size-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
                  Pilihan studi
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
                  Periksa kembali program pilihanmu.
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  Pilihan masih dapat diperbarui sebelum akun dibuat.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <SelectField
                label="Jenjang"
                value={selection.level}
                onChange={updateLevel}
                options={levels.map((item) => ({ value: item, label: item }))}
              />
              <SelectField
                label="Fakultas"
                value={selection.faculty}
                onChange={updateFaculty}
                options={faculties.map((item) => ({
                  value: item,
                  label: item,
                }))}
              />
              <SelectField
                label="Program Studi"
                value={selection.programId}
                onChange={updateProgram}
                options={programs.map((item) => ({
                  value: item.id,
                  label: item.name,
                }))}
              />
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
                <UserRound className="size-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
                  Data akun
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
                  Kenalkan dirimu.
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  Gunakan email dan nomor WhatsApp yang selalu aktif.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField
                label="Nama lengkap"
                error={errors.fullName?.message}
                icon={<UserRound className="size-4" />}
              >
                <input
                  {...register("fullName")}
                  className={`${inputClassName} pl-11`}
                  placeholder="Sesuai identitas resmi"
                  autoComplete="name"
                />
              </FormField>

              <FormField
                label="Email"
                error={errors.email?.message}
                icon={<AtSign className="size-4" />}
              >
                <input
                  {...register("email")}
                  type="email"
                  className={`${inputClassName} pl-11`}
                  placeholder="nama@email.com"
                  autoComplete="email"
                />
              </FormField>

              <FormField
                label="Nomor WhatsApp"
                error={errors.whatsapp?.message}
                icon={<Phone className="size-4" />}
              >
                <input
                  {...register("whatsapp")}
                  inputMode="numeric"
                  className={`${inputClassName} pl-11`}
                  placeholder="08xxxxxxxxxx"
                  autoComplete="tel"
                />
              </FormField>

              <FormField
                label="Password"
                error={errors.password?.message}
                icon={<LockKeyhole className="size-4" />}
                action={
                  <PasswordToggle
                    visible={showPassword}
                    onClick={() => setShowPassword((current) => !current)}
                  />
                }
              >
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  className={`${inputClassName} px-11`}
                  placeholder="Minimal 8 karakter"
                  autoComplete="new-password"
                />
              </FormField>

              <div className="sm:col-start-2">
                <div className="mb-2 grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((item) => (
                    <span
                      key={item}
                      className={`h-1.5 rounded-full transition-colors ${
                        item <= passwordScore ? "bg-blue-600" : "bg-slate-100"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[11px] leading-4 text-slate-400">
                  Password lebih kuat dengan huruf besar, angka, dan simbol.
                </p>
              </div>

              <div className="sm:col-span-2 sm:max-w-[calc(50%-0.625rem)]">
                <FormField
                  label="Konfirmasi password"
                  error={errors.confirmPassword?.message}
                  icon={<LockKeyhole className="size-4" />}
                  action={
                    <PasswordToggle
                      visible={showConfirmation}
                      onClick={() =>
                        setShowConfirmation((current) => !current)
                      }
                    />
                  }
                >
                  <input
                    {...register("confirmPassword")}
                    type={showConfirmation ? "text" : "password"}
                    className={`${inputClassName} px-11`}
                    placeholder="Ulangi password"
                    autoComplete="new-password"
                  />
                </FormField>
              </div>
            </div>
          </div>
        </form>

        <div className="lg:sticky lg:top-6">
          <SelectionSummaryCard
            selection={selection}
            waveName={selection.waveName}
            registrationFee={selection.registrationFee}
            actionLabel="Buat Akun Pendaftaran"
            onAction={() => void handleSubmit(onSubmit)()}
            isLoading={registerApplicant.isPending}
          />
          <button
            type="button"
            onClick={() => router.push("/pendaftaran/pilih-program")}
            className="mt-4 min-h-11 w-full rounded-xl text-xs font-bold text-slate-500 transition-colors hover:bg-white hover:text-blue-700"
          >
            Kembali ke pemilihan program
          </button>
        </div>
      </section>
    </PmbFlowShell>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-bold text-slate-700">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClassName} cursor-pointer`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function FormField({
  label,
  error,
  icon,
  action,
  children,
}: {
  label: string;
  error?: string;
  icon: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold text-slate-700">
        {label}
      </span>
      <span className="relative block">
        <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400">
          {icon}
        </span>
        {children}
        {action}
      </span>
      {error && (
        <span className="mt-1.5 block text-xs font-medium text-rose-600">
          {error}
        </span>
      )}
    </label>
  );
}

function PasswordToggle({
  visible,
  onClick,
}: {
  visible: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
      className="absolute right-2.5 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
    >
      {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
    </button>
  );
}
