import { z } from "zod";
import {
  applicationFormDraftSchema,
  applicationSubmissionSchema,
} from "@/features/pmb/schemas/application-form.schema";
import { paymentStateSchema } from "@/features/pmb/schemas/payment.schema";
import {
  emptyApplicationFormDraft,
  emptyPaymentState,
} from "@/features/pmb/utils/application-form.defaults";

export const registrationFormSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "Nama lengkap minimal 3 karakter.")
      .max(100, "Nama lengkap maksimal 100 karakter."),
    email: z
      .email("Masukkan alamat email yang valid.")
      .transform((value) => value.toLowerCase()),
    whatsapp: z
      .string()
      .regex(/^\d+$/, "Nomor WhatsApp hanya boleh berisi angka.")
      .regex(
        /^08\d{8,11}$/,
        "Gunakan format 08xxxxxxxxxx dengan panjang 10–13 digit.",
      ),
    password: z
      .string()
      .min(8, "Password minimal 8 karakter.")
      .max(72, "Password maksimal 72 karakter."),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Konfirmasi password belum sama.",
    path: ["confirmPassword"],
  });

export type RegistrationFormValues = z.input<typeof registrationFormSchema>;

export const studySelectionSchema = z.object({
  level: z.string().min(1),
  faculty: z.string().default(""),
  programId: z.string().min(1),
  programName: z.string().min(1),
  studySystemId: z.string().default(""),
  studySystem: z.string().default(""),
  admissionPathId: z.string().default(""),
  admissionPathName: z.string().default(""),
  admissionPathDescription: z.string().default(""),
  waveId: z.string().default(""),
  waveName: z.string().default(""),
  registrationFee: z.number().nonnegative(),
});

export const applicantSessionSchema = z.object({
  accountId: z.string().min(1).default("CAM-ACCOUNT-MIGRATED"),
  applicantNumber: z.string().min(1).nullable().default(null),
  fullName: z.string().min(1),
  email: z.email(),
  whatsapp: z.string().min(1),
  status: z.string().min(1),
  registeredAt: z.string().min(1),
});

export const registrationStorageSchema = z.object({
  selection: studySelectionSchema.nullable(),
  applicant: applicantSessionSchema.nullable(),
  payment: paymentStateSchema.default(emptyPaymentState),
  formDraft: applicationFormDraftSchema.default(emptyApplicationFormDraft),
  formSubmission: applicationSubmissionSchema.nullable().default(null),
});
