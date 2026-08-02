import { z } from "zod";
import type { Citizenship } from "@/features/pmb/types/application-form.types";

export const personalDataSchema = z
  .object({
    citizenship: z.enum(["WNI", "WNA"]),
    country: z.string().trim(),
    identityNumber: z.string().trim(),
    fullName: z.string().trim().min(3, "Nama lengkap minimal 3 karakter."),
    birthPlace: z.string().trim().min(2, "Tempat lahir wajib diisi."),
    birthDate: z.string().min(1, "Tanggal lahir wajib dipilih."),
    gender: z.string().min(1, "Jenis kelamin wajib dipilih."),
    religion: z.string().min(1, "Agama wajib dipilih."),
  })
  .superRefine((data, context) => {
    if (data.citizenship === "WNI") {
      if (!/^\d{16}$/.test(data.identityNumber)) {
        context.addIssue({
          code: "custom",
          path: ["identityNumber"],
          message: "NIK harus terdiri dari 16 digit.",
        });
      }
    } else {
      if (data.identityNumber.length < 6) {
        context.addIssue({
          code: "custom",
          path: ["identityNumber"],
          message: "Personal Number minimal 6 karakter.",
        });
      }
      if (!data.country) {
        context.addIssue({
          code: "custom",
          path: ["country"],
          message: "Negara asal wajib dipilih.",
        });
      }
    }
  });

export const addressDataSchema = z
  .object({
    citizenship: z.enum(["WNI", "WNA"]),
    villageId: z.string(),
    villageName: z.string(),
    district: z.string(),
    city: z.string(),
    province: z.string(),
    postalCode: z.string(),
    fullAddress: z.string(),
  })
  .superRefine((data, context) => {
    if (data.citizenship === "WNI" && !data.villageId) {
      context.addIssue({
        code: "custom",
        path: ["villageName"],
        message: "Pilih desa atau kelurahan dari hasil pencarian.",
      });
    }

    if (data.citizenship === "WNA") {
      if (data.fullAddress.trim().length < 10) {
        context.addIssue({
          code: "custom",
          path: ["fullAddress"],
          message: "Alamat lengkap minimal 10 karakter.",
        });
      }
    }
  });

const educationDataBaseSchema = z
  .object({
    nisn: z.string().trim(),
    major: z.string().trim().min(2, "Jurusan wajib diisi."),
    graduationYear: z
      .string()
      .regex(/^\d{4}$/, "Tahun lulus harus terdiri dari 4 digit."),
    npsn: z.string().regex(/^\d{8}$/, "NPSN harus terdiri dari 8 digit."),
    schoolName: z.string().trim(),
    schoolAddress: z.string().trim(),
    manualSchool: z.boolean(),
  })
  .superRefine((data, context) => {
    if (data.schoolName.length < 3) {
      context.addIssue({
        code: "custom",
        path: ["schoolName"],
        message: "Nama sekolah belum tersedia.",
      });
    }
    if (data.schoolAddress.length < 8) {
      context.addIssue({
        code: "custom",
        path: ["schoolAddress"],
        message: "Alamat sekolah belum tersedia.",
      });
    }
  });

export function createEducationDataSchema(citizenship: Citizenship) {
  return educationDataBaseSchema.superRefine((data, context) => {
    if (citizenship === "WNI" && !/^\d{10}$/.test(data.nisn)) {
      context.addIssue({
        code: "custom",
        path: ["nisn"],
        message: "NISN harus terdiri dari 10 digit.",
      });
    }

    if (citizenship === "WNA" && data.nisn && !/^\d{10}$/.test(data.nisn)) {
      context.addIssue({
        code: "custom",
        path: ["nisn"],
        message: "NISN harus terdiri dari 10 digit jika diisi.",
      });
    }
  });
}

export const declarationSchema = z.object({
  declaration: z.boolean().refine((value) => value, {
    message: "Pernyataan kebenaran data wajib disetujui.",
  }),
});

export const applicationFormDraftSchema = z.object({
  personal: z.object({
    citizenship: z.enum(["WNI", "WNA"]).default("WNI"),
    country: z.string().default(""),
    identityNumber: z.string().default(""),
    fullName: z.string().default(""),
    birthPlace: z.string().default(""),
    birthDate: z.string().default(""),
    gender: z.string().default(""),
    religion: z.string().default(""),
  }),
  address: z.object({
    villageId: z.string().default(""),
    villageName: z.string().default(""),
    district: z.string().default(""),
    city: z.string().default(""),
    province: z.string().default(""),
    postalCode: z.string().default(""),
    fullAddress: z.string().default(""),
  }),
  education: z.object({
    nisn: z.string().default(""),
    major: z.string().default(""),
    graduationYear: z.string().default(""),
    npsn: z.string().default(""),
    schoolName: z.string().default(""),
    schoolAddress: z.string().default(""),
    manualSchool: z.boolean().default(false),
  }),
  lastStep: z
    .number()
    .int()
    .min(1)
    .max(5)
    .transform((value) => Math.min(value, 4))
    .default(1),
  updatedAt: z.string().nullable().default(null),
});

export const applicationSubmissionSchema = z.object({
  applicantNumber: z.string().min(1).default("PMB-2026-001842"),
  status: z
    .enum([
      "Menunggu Verifikasi Administrasi",
      "Jadwal Seleksi Tes Potensi Akademik",
    ])
    .transform(() => "Jadwal Seleksi Tes Potensi Akademik" as const),
  submittedAt: z.string().min(1),
  submissionNumber: z.string().min(1),
});

export type PersonalDataFormValues = z.input<typeof personalDataSchema>;
export type AddressDataFormValues = z.input<typeof addressDataSchema>;
export type EducationDataFormValues = z.input<typeof educationDataBaseSchema>;
export type DeclarationFormValues = z.input<typeof declarationSchema>;
