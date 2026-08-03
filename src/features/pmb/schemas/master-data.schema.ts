import { z } from "zod";

const identifierSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
});

const toOneRelationshipSchema = z.object({
  data: identifierSchema.nullable(),
});

const facultyResourceSchema = identifierSchema.extend({
  type: z.literal("master_faculties"),
  attributes: z.object({
    name: z.string().min(1),
    code: z.string().min(1),
  }),
});

const studyProgramResourceSchema = identifierSchema.extend({
  type: z.literal("master_study_programs"),
  attributes: z.object({
    name: z.string().min(1),
    code: z.string().min(1),
    level: z.string().trim().min(1).nullish(),
    accreditation: z.string().min(1),
  }),
  relationships: z.object({
    faculty: toOneRelationshipSchema,
  }),
});

export const studyProgramDocumentSchema = z.object({
  data: z.array(studyProgramResourceSchema),
  included: z.array(facultyResourceSchema).default([]),
});

export const normalizedStudyProgramSchema = z.object({
  id: z.string().min(1),
  type: z.literal("master_study_programs"),
  name: z.string().min(1),
  level: z.string().trim().min(1).nullish(),
  code: z.string().min(1),
  accreditation: z.string().min(1),
  faculty: z.object({
    id: z.string().min(1),
    type: z.literal("master_faculties"),
    name: z.string().min(1),
    code: z.string().min(1),
  }),
});

const classScheduleResourceSchema = identifierSchema.extend({
  type: z.literal("master_class_schedules"),
  attributes: z.object({
    name: z.string().min(1),
    campus: z.string().min(1),
    session: z.string().min(1),
  }),
});

export const classScheduleDocumentSchema = z.object({
  data: z.array(classScheduleResourceSchema),
});

export const normalizedClassScheduleSchema = z.object({
  id: z.string().min(1),
  type: z.literal("master_class_schedules"),
  name: z.string().min(1),
  campus: z.string().min(1),
  session: z.string().min(1),
});

const admissionPathResourceSchema = identifierSchema.extend({
  type: z.literal("master_admission_paths"),
  attributes: z.object({
    code: z.string().min(1),
    name: z.string().min(1),
    description: z.string().min(1),
  }),
});

export const admissionPathDocumentSchema = z.object({
  data: z.array(admissionPathResourceSchema),
});

export const normalizedAdmissionPathSchema = z.object({
  id: z.string().min(1),
  type: z.literal("master_admission_paths"),
  code: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
});

const provinceResourceSchema = identifierSchema.extend({
  type: z.literal("master_provinces"),
  attributes: z.object({
    code: z.string().min(1),
    name: z.string().min(1),
  }),
});

const regencyResourceSchema = identifierSchema.extend({
  type: z.literal("master_regencies"),
  attributes: z.object({
    code: z.string().min(1),
    name: z.string().min(1),
  }),
  relationships: z.object({
    province: toOneRelationshipSchema,
  }),
});

const districtResourceSchema = identifierSchema.extend({
  type: z.literal("master_districts"),
  attributes: z.object({
    code: z.string().min(1),
    name: z.string().min(1),
  }),
  relationships: z.object({
    regency: toOneRelationshipSchema,
  }),
});

const villageResourceSchema = identifierSchema.extend({
  type: z.literal("master_villages"),
  attributes: z.object({
    code: z.string().min(1),
    name: z.string().min(1),
  }),
  relationships: z.object({
    district: toOneRelationshipSchema,
  }),
});

export const villageDocumentSchema = z.object({
  data: z.array(villageResourceSchema),
  included: z
    .array(
      z.union([
        districtResourceSchema,
        regencyResourceSchema,
        provinceResourceSchema,
      ]),
    )
    .default([]),
});

export const normalizedVillageSchema = z.object({
  id: z.string().min(1),
  type: z.literal("master_villages"),
  code: z.string().min(1),
  name: z.string().min(1),
  district: z.object({
    id: z.string().min(1),
    type: z.literal("master_districts"),
    code: z.string().min(1),
    name: z.string().min(1),
    regency: z.object({
      id: z.string().min(1),
      type: z.literal("master_regencies"),
      code: z.string().min(1),
      name: z.string().min(1),
      province: z.object({
        id: z.string().min(1),
        type: z.literal("master_provinces"),
        code: z.string().min(1),
        name: z.string().min(1),
      }),
    }),
  }),
});

export type StudyProgramDocument = z.infer<typeof studyProgramDocumentSchema>;
export type ClassScheduleDocument = z.infer<
  typeof classScheduleDocumentSchema
>;
export type AdmissionPathDocument = z.infer<typeof admissionPathDocumentSchema>;
export type VillageDocument = z.infer<typeof villageDocumentSchema>;
