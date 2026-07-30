import { z } from "zod";

export const paymentBankIdSchema = z.enum(["bni", "bri", "mandiri"]);

export const virtualAccountSchema = z.object({
  number: z.string().min(1),
  bankId: paymentBankIdSchema,
  bankName: z.string().min(1),
  amount: z.number().nonnegative(),
  generatedAt: z.string().min(1),
  expiresAt: z.string().min(1),
  status: z.enum(["active", "paid"]),
});

export const paymentReceiptSchema = z.object({
  referenceNumber: z.string().min(1),
  bankId: paymentBankIdSchema,
  bankName: z.string().min(1),
  paidAt: z.string().min(1),
});

export const paymentStateSchema = z.object({
  selectedBankId: paymentBankIdSchema.nullable().default(null),
  virtualAccount: virtualAccountSchema.nullable().default(null),
  receipt: paymentReceiptSchema.nullable().default(null),
});
