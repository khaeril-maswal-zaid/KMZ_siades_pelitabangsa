"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  LoaderCircle,
  SearchX,
} from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  FormControl,
  FormStepActions,
  formInputClassName,
} from "@/features/pmb/components/application-form/form-controls";
import { StepHeading } from "@/features/pmb/components/application-form/personal-step";
import { useSchoolLookup } from "@/features/pmb/hooks/use-application-form";
import {
  createEducationDataSchema,
  type EducationDataFormValues,
} from "@/features/pmb/schemas/application-form.schema";
import type {
  Citizenship,
  EducationData,
} from "@/features/pmb/types/application-form.types";

export function EducationStep({
  citizenship,
  defaultValues,
  onNext,
  onBack,
  isSaving,
}: {
  citizenship: Citizenship;
  defaultValues: EducationData;
  onNext: (values: EducationData) => void;
  onBack: (values: EducationData) => void;
  isSaving: boolean;
}) {
  const validationSchema = useMemo(
    () => createEducationDataSchema(citizenship),
    [citizenship],
  );
  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<EducationDataFormValues>({
    resolver: zodResolver(validationSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues,
  });
  const npsn = useWatch({ control, name: "npsn" });
  const manualSchool = useWatch({ control, name: "manualSchool" });
  const {
    data: school,
    isFetching,
    isFetched,
  } = useSchoolLookup(npsn);

  useEffect(() => {
    if (school && !manualSchool) {
      setValue("schoolName", school.name, { shouldValidate: true });
      setValue("schoolAddress", school.address, { shouldValidate: true });
    }
  }, [manualSchool, school, setValue]);

  const schoolNotFound =
    /^\d{8}$/.test(npsn) && isFetched && !isFetching && !school;

  function enableManualInput() {
    setValue("manualSchool", true);
    setValue("schoolName", "");
    setValue("schoolAddress", "");
  }

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate>
      <StepHeading
        icon={<BookOpen className="size-5" />}
        eyebrow="Langkah 3"
        title="Data pendidikan"
        description="Masukkan riwayat sekolah terakhir. Data sekolah akan dicari otomatis melalui NPSN."
      />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormControl
            label={citizenship === "WNI" ? "NISN" : "NISN (jika tersedia)"}
            error={errors.nisn?.message}
            helper={
              citizenship === "WNI"
                ? "Masukkan 10 digit NISN sesuai data sekolah."
                : "Kosongkan jika tidak memiliki NISN."
            }
          >
            <input
              {...register("nisn")}
              inputMode="numeric"
              maxLength={10}
              className={formInputClassName}
              placeholder="10 digit NISN"
            />
          </FormControl>
        </div>

        <FormControl label="Jurusan" error={errors.major?.message}>
          <input
            {...register("major")}
            className={formInputClassName}
            placeholder="Contoh: IPA, IPS, TKJ"
          />
        </FormControl>

        <FormControl
          label="Tahun lulus"
          error={errors.graduationYear?.message}
        >
          <input
            {...register("graduationYear")}
            inputMode="numeric"
            maxLength={4}
            className={formInputClassName}
            placeholder="2026"
          />
        </FormControl>

        <div className="sm:col-span-2">
          <FormControl
            label="NPSN"
            error={errors.npsn?.message}
            helper="Gunakan contoh 20219332 untuk mencoba pencarian dummy."
          >
            <div className="relative">
              <Building2 className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                {...register("npsn", {
                  onChange: () => {
                    setValue("manualSchool", false);
                    setValue("schoolName", "");
                    setValue("schoolAddress", "");
                  },
                })}
                inputMode="numeric"
                maxLength={8}
                className={`${formInputClassName} pl-11 pr-11`}
                placeholder="8 digit NPSN"
              />
              {isFetching && (
                <LoaderCircle className="absolute right-4 top-1/2 size-4 -translate-y-1/2 animate-spin text-blue-600" />
              )}
            </div>
          </FormControl>
        </div>

        {school && !manualSchool && (
          <div className="sm:col-span-2">
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-4">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-bold text-emerald-900">
                  Sekolah ditemukan
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-900">
                  {school.name}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {school.address}
                </p>
              </div>
            </div>
          </div>
        )}

        {schoolNotFound && !manualSchool && (
          <div className="sm:col-span-2">
            <div className="flex flex-col gap-4 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <SearchX className="mt-0.5 size-5 shrink-0 text-amber-700" />
                <div>
                  <p className="text-sm font-bold text-amber-900">
                    Sekolah belum ditemukan
                  </p>
                  <p className="mt-1 text-xs leading-5 text-amber-800">
                    Periksa kembali NPSN atau masukkan data sekolah secara
                    manual.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={enableManualInput}
                className="min-h-10 shrink-0 rounded-xl bg-white px-4 text-xs font-bold text-amber-800 shadow-sm transition-colors hover:bg-amber-100"
              >
                Input Manual
              </button>
            </div>
          </div>
        )}

        {manualSchool && (
          <>
            <div className="sm:col-span-2">
              <FormControl
                label="Nama sekolah"
                error={errors.schoolName?.message}
              >
                <input
                  {...register("schoolName")}
                  className={formInputClassName}
                  placeholder="Nama sekolah"
                />
              </FormControl>
            </div>
            <div className="sm:col-span-2">
              <FormControl
                label="Alamat sekolah"
                error={errors.schoolAddress?.message}
              >
                <textarea
                  {...register("schoolAddress")}
                  className={`${formInputClassName} min-h-28 resize-y py-3.5`}
                  placeholder="Alamat lengkap sekolah"
                />
              </FormControl>
            </div>
          </>
        )}
      </div>

      <FormStepActions
        isSaving={isSaving}
        onBack={() => onBack(getValues())}
      />
    </form>
  );
}
