"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { HeartHandshake, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  FormControl,
  FormStepActions,
  formInputClassName,
} from "@/features/pmb/components/application-form/form-controls";
import { StepHeading } from "@/features/pmb/components/application-form/personal-step";
import {
  parentDataSchema,
  type ParentDataFormValues,
} from "@/features/pmb/schemas/application-form.schema";
import type { ParentData } from "@/features/pmb/types/application-form.types";

export function ParentsStep({
  defaultValues,
  onNext,
  onBack,
  isSaving,
}: {
  defaultValues: ParentData;
  onNext: (values: ParentData) => void;
  onBack: (values: ParentData) => void;
  isSaving: boolean;
}) {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ParentDataFormValues>({
    resolver: zodResolver(parentDataSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate>
      <StepHeading
        icon={<HeartHandshake className="size-5" />}
        eyebrow="Langkah 4"
        title="Data orang tua"
        description="Informasi ini digunakan sebagai bagian dari kelengkapan administrasi calon mahasiswa."
      />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <FormControl label="Nama ayah" error={errors.fatherName?.message}>
          <div className="relative">
            <UserRound className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              {...register("fatherName")}
              className={`${formInputClassName} pl-11`}
              placeholder="Nama lengkap ayah"
            />
          </div>
        </FormControl>

        <FormControl label="Nama ibu" error={errors.motherName?.message}>
          <div className="relative">
            <UserRound className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              {...register("motherName")}
              className={`${formInputClassName} pl-11`}
              placeholder="Nama lengkap ibu"
            />
          </div>
        </FormControl>
      </div>

      <FormStepActions
        isSaving={isSaving}
        onBack={() => onBack(getValues())}
      />
    </form>
  );
}
