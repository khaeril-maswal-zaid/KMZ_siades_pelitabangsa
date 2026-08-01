"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Fingerprint, UserRound } from "lucide-react";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  FormControl,
  FormStepActions,
  formInputClassName,
} from "@/features/pmb/components/application-form/form-controls";
import {
  countryOptionsMock,
  religionOptionsMock,
} from "@/features/pmb/mocks/application-form.mock";
import {
  personalDataSchema,
  type PersonalDataFormValues,
} from "@/features/pmb/schemas/application-form.schema";
import type { PersonalData } from "@/features/pmb/types/application-form.types";

export function PersonalStep({
  defaultValues,
  applicantName,
  onNext,
  isSaving,
}: {
  defaultValues: PersonalData;
  applicantName: string;
  onNext: (values: PersonalData) => void;
  isSaving: boolean;
}) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<PersonalDataFormValues>({
    resolver: zodResolver(personalDataSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      ...defaultValues,
      fullName: defaultValues.fullName || applicantName,
    },
  });
  const citizenship = useWatch({ control, name: "citizenship" });
  const country = useWatch({ control, name: "country" });

  useEffect(() => {
    if (citizenship === "WNI" && country !== "Indonesia") {
      setValue("country", "Indonesia", { shouldValidate: true });
    }
    if (citizenship === "WNA" && country === "Indonesia") {
      setValue("country", "", { shouldValidate: true });
    }
  }, [citizenship, country, setValue]);

  return (
    <form onSubmit={handleSubmit((values) => onNext(values))} noValidate>
      <StepHeading
        icon={<UserRound className="size-5" />}
        eyebrow="Langkah 1"
        title="Data diri"
        description="Isi data sesuai dokumen identitas resmi agar proses verifikasi berjalan lancar."
      />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormControl
            label="Kewarganegaraan"
            error={errors.citizenship?.message}
          >
            <div className="grid grid-cols-2 gap-3">
              {(["WNI", "WNA"] as const).map((item) => (
                <label
                  key={item}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border px-4 text-sm font-bold transition-colors ${
                    citizenship === item
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <input
                    {...register("citizenship")}
                    type="radio"
                    value={item}
                    className="size-4 accent-blue-600"
                  />
                  {item === "WNI"
                    ? "Warga Negara Indonesia"
                    : "Warga Negara Asing"}
                </label>
              ))}
            </div>
          </FormControl>
        </div>

        {citizenship === "WNA" && (
          <div className="sm:col-span-2">
            <FormControl
              label="Negara asal"
              error={errors.country?.message}
              helper="Pilih negara sesuai dokumen kewarganegaraan."
            >
              <select {...register("country")} className={formInputClassName}>
                <option value="">Pilih negara asal</option>
                {countryOptionsMock.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FormControl>
          </div>
        )}

        <FormControl
          label={citizenship === "WNI" ? "NIK" : "Personal Number"}
          error={errors.identityNumber?.message}
          helper={
            citizenship === "WNI"
              ? "Masukkan 16 digit NIK."
              : "Gunakan nomor identitas dari negara asal."
          }
        >
          <div className="relative">
            <Fingerprint className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              {...register("identityNumber")}
              inputMode={citizenship === "WNI" ? "numeric" : "text"}
              className={`${formInputClassName} pl-11`}
              placeholder={
                citizenship === "WNI"
                  ? "3273xxxxxxxxxxxx"
                  : "Personal Number"
              }
            />
          </div>
        </FormControl>

        <div className="sm:col-span-2">
          <FormControl
            label="Nama lengkap"
            error={errors.fullName?.message}
          >
            <input
              {...register("fullName")}
              className={formInputClassName}
              placeholder="Sesuai kartu identitas"
              autoComplete="name"
            />
          </FormControl>
        </div>

        <FormControl
          label="Tempat lahir"
          error={errors.birthPlace?.message}
        >
          <input
            {...register("birthPlace")}
            className={formInputClassName}
            placeholder="Contoh: Bandung"
          />
        </FormControl>

        <FormControl
          label="Tanggal lahir"
          error={errors.birthDate?.message}
        >
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              {...register("birthDate")}
              type="date"
              max={new Date().toISOString().split("T")[0]}
              className={`${formInputClassName} pl-11`}
            />
          </div>
        </FormControl>

        <FormControl
          label="Jenis kelamin"
          error={errors.gender?.message}
        >
          <select {...register("gender")} className={formInputClassName}>
            <option value="">Pilih jenis kelamin</option>
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </FormControl>

        <FormControl label="Agama" error={errors.religion?.message}>
          <select {...register("religion")} className={formInputClassName}>
            <option value="">Pilih agama</option>
            {religionOptionsMock.map((religion) => (
              <option key={religion} value={religion}>
                {religion}
              </option>
            ))}
          </select>
        </FormControl>
      </div>

      <FormStepActions isSaving={isSaving} />
    </form>
  );
}

export function StepHeading({
  icon,
  eyebrow,
  title,
  description,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
        {icon}
      </span>
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
          {eyebrow}
        </p>
        <h2 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-slate-950">
          {title}
        </h2>
        <p className="mt-1.5 text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}
