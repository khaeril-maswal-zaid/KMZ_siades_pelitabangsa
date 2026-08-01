import { z } from "zod";

export const adminSearchSchema = z.object({
  query: z.string().trim().max(100, "Pencarian maksimal 100 karakter."),
});

export const reviewDecisionSchema = z
  .object({
    decision: z.enum(["approve", "revision"]),
    note: z.string().trim().max(500, "Catatan maksimal 500 karakter."),
    checklist: z.array(z.string()),
  })
  .superRefine((data, context) => {
    if (data.decision === "approve" && data.checklist.length < 4) {
      context.addIssue({
        code: "custom",
        path: ["checklist"],
        message: "Selesaikan seluruh checklist sebelum menyetujui.",
      });
    }

    if (data.decision === "revision" && data.note.length < 10) {
      context.addIssue({
        code: "custom",
        path: ["note"],
        message: "Jelaskan kebutuhan revisi minimal 10 karakter.",
      });
    }
  });

export type AdminSearchValues = z.input<typeof adminSearchSchema>;
export type ReviewDecisionValues = z.input<typeof reviewDecisionSchema>;
