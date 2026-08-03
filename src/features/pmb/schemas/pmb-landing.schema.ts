import { z } from "zod";

const programAccentSchema = z.enum(["blue", "cyan", "indigo", "sky"]);
const waveStatusSchema = z.enum(["active", "upcoming", "closed"]);
const admissionStepIconSchema = z.enum([
  "program",
  "account",
  "payment",
  "form",
]);

export const pmbLandingMockResponseSchema = z.object({
  data: z.object({
    campus: z.object({
      institution_type: z.string().min(1),
      name: z.string().min(1),
      description: z.string().min(1),
      contact: z.object({
        whatsapp_label: z.string().min(1),
        whatsapp_url: z.url(),
        email: z.email(),
        address: z.string().min(1),
        help_hours: z.string().min(1),
      }),
    }),
    academic_year: z.string().min(1),
    registration_fee: z.number().nonnegative(),
    active_wave: z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      period: z.string().min(1),
      status: waveStatusSchema,
    }),
    programs: z.array(
      z.object({
        id: z.string().min(1),
        level: z.string().min(1),
        faculty: z.string().min(1),
        name: z.string().min(1),
        description: z.string().min(1),
        accent: programAccentSchema,
      }),
    ),
    admission_steps: z.array(
      z.object({
        id: z.string().min(1),
        order: z.number().int().positive(),
        icon: admissionStepIconSchema,
        title: z.string().min(1),
        description: z.string().min(1),
      }),
    ),
    faqs: z.array(
      z.object({
        id: z.string().min(1),
        question: z.string().min(1),
        answer: z.string().min(1),
      }),
    ),
  }),
});

export type PmbLandingMockResponse = z.infer<
  typeof pmbLandingMockResponseSchema
>;
