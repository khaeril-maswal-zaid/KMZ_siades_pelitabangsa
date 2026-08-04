import { z } from "zod";

const resourceIdentifierSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
});

const includedResourceSchema = resourceIdentifierSchema.extend({
  attributes: z.record(z.unknown()).optional(),
  relationships: z.record(z.unknown()).optional(),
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
        user: z
          .object({
            data: resourceIdentifierSchema,
          })
          .optional(),
        studyProgramChoices: z
          .object({
            data: z.array(resourceIdentifierSchema).default([]),
          })
          .optional(),
      })
      .optional(),
  }),
  included: z.array(includedResourceSchema).default([]),
  meta: z.object({
    message: z.string().min(1),
    token: z.string().min(1),
  }),
});

export type AuthenticationApiResponse = z.infer<
  typeof authenticationResponseSchema
>;
