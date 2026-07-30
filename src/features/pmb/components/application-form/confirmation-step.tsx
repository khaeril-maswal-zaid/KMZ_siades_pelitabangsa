"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  BadgeCheck,
  BookOpen,
  HeartHandshake,
  LoaderCircle,
  MapPin,
  Send,
  UserRound,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { StepHeading } from "@/features/pmb/components/application-form/personal-step";
import {
  declarationSchema,
  type DeclarationFormValues,
} from "@/features/pmb/schemas/application-form.schema";
import type { ApplicationFormDraft } from "@/features/pmb/types/application-form.types";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function ConfirmationStep({
  draft,
  onBack,
  onSubmit,
  isSubmitting,
}: {
  draft: ApplicationFormDraft;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<DeclarationFormValues>({
    resolver: zodResolver(declarationSchema),
    mode: "onChange",
    defaultValues: { declaration: false },
  });
  const declaration = useWatch({ control, name: "declaration" });

  const isWni = draft.personal.citizenship === "WNI";
  const formattedBirthDate = draft.personal.birthDate
    ? dateFormatter.format(new Date(`${draft.personal.birthDate}T00:00:00`))
    : "-";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <StepHeading
        icon={<BadgeCheck className="size-5" />}
        eyebrow="Langkah 5"
        title="Konfirmasi data"
        description="Periksa kembali seluruh data sebelum formulir dikirim untuk verifikasi administrasi."
      />

      <div className="mt-7 grid gap-4">
        <SummarySection
          icon={<UserRound className="size-4" />}
          title="Data Diri"
          items={[
            ["Kewarganegaraan", draft.personal.citizenship],
            [
              isWni ? "NIK" : "Personal Number",
              draft.personal.identityNumber,
            ],
            ["NISN", draft.personal.nisn || "-"],
            ["Nama Lengkap", draft.personal.fullName],
            ["Tempat, Tanggal Lahir", `${draft.personal.birthPlace}, ${formattedBirthDate}`],
            ["Jenis Kelamin", draft.personal.gender],
            ["Agama", draft.personal.religion],
          ]}
        />
        <SummarySection
          icon={<MapPin className="size-4" />}
          title="Data Alamat"
          items={
            isWni
              ? [
                  ["Desa/Kelurahan", draft.address.villageName],
                  ["Kecamatan", draft.address.district],
                  ["Kabupaten/Kota", draft.address.city],
                  ["Provinsi", draft.address.province],
                  ["Kode Pos", draft.address.postalCode],
                ]
              : [
                  ["Negara", draft.address.country],
                  ["Alamat Lengkap", draft.address.fullAddress],
                ]
          }
        />
        <SummarySection
          icon={<BookOpen className="size-4" />}
          title="Data Pendidikan"
          items={[
            ["Jurusan", draft.education.major],
            ["Tahun Lulus", draft.education.graduationYear],
            ["NPSN", draft.education.npsn],
            ["Nama Sekolah", draft.education.schoolName],
            ["Alamat Sekolah", draft.education.schoolAddress],
          ]}
        />
        <SummarySection
          icon={<HeartHandshake className="size-4" />}
          title="Data Orang Tua"
          items={[
            ["Nama Ayah", draft.parents.fatherName],
            ["Nama Ibu", draft.parents.motherName],
          ]}
        />
      </div>

      <label
        className={`mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
          errors.declaration
            ? "border-rose-200 bg-rose-50"
            : "border-blue-100 bg-blue-50/70"
        }`}
      >
        <input
          {...register("declaration")}
          type="checkbox"
          className="mt-0.5 size-4 shrink-0 accent-blue-600"
        />
        <span>
          <span className="block text-sm font-bold leading-5 text-slate-900">
            Saya menyatakan seluruh data yang saya isi adalah benar.
          </span>
          <span className="mt-1 block text-xs leading-5 text-slate-500">
            Data akan digunakan dalam proses penerimaan mahasiswa baru dan
            verifikasi administrasi.
          </span>
          {errors.declaration && (
            <span className="mt-1 block text-xs font-medium text-rose-600">
              {errors.declaration.message}
            </span>
          )}
        </span>
      </label>

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting || !declaration}
          className="min-h-11 rounded-xl px-5 text-sm font-bold text-slate-500 transition-colors hover:bg-slate-50 hover:text-blue-700 disabled:opacity-50"
        >
          Kembali
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-wait disabled:bg-blue-400 disabled:hover:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              Mengirim formulir...
            </>
          ) : (
            <>
              Submit Formulir
              <Send className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function SummarySection({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[][];
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
      <div className="flex items-center gap-2 text-blue-700">
        {icon}
        <h3 className="text-xs font-extrabold uppercase tracking-[0.12em]">
          {title}
        </h3>
      </div>
      <dl className="mt-4 grid gap-x-5 gap-y-3 sm:grid-cols-2">
        {items.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] font-semibold text-slate-400">
              {label}
            </dt>
            <dd className="mt-0.5 text-sm font-bold leading-5 text-slate-900">
              {value || "-"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
