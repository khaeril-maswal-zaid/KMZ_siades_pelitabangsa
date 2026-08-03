import { z } from "zod";

const resourceIdentifierSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
});

export const authenticationResponseSchema = z.object({
  data: z.object({
    id: z.string().min(1),
    type: z.string().min(1),
    attributes: z.object({
      registration_number: z.string().min(1).nullable(),
      full_name: z.string().min(1),
      phone: z.string().min(1),
      created_at: z.string().min(1),
    }),
    relationships: z
      .object({
        user: z.object({ data: resourceIdentifierSchema }),
      })
      .optional(),
  }),
  included: z
    .array(
      resourceIdentifierSchema.extend({
        attributes: z.object({ email: z.email() }),
      }),
    )
    .default([]),
  meta: z.object({
    message: z.string().min(1),
    token: z.string().min(1),
  }),
});

export type AuthenticationApiResponse = z.infer<
  typeof authenticationResponseSchema
>;
