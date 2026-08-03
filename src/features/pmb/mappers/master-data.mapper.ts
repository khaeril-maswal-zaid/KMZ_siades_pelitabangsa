import {
  normalizedStudyProgramSchema,
  normalizedVillageSchema,
  studyProgramDocumentSchema,
  villageDocumentSchema,
} from "@/features/pmb/schemas/master-data.schema";
import type {
  MasterStudyProgram,
  MasterVillage,
} from "@/features/pmb/types/master-data.types";
import { ApiError } from "@/lib/api-error";
import { normalizeResource, type JsonApiResource } from "@/lib/json-api";

export function mapStudyProgramDocument(input: unknown): MasterStudyProgram[] {
  const parsedDocument = studyProgramDocumentSchema.safeParse(input);
  if (!parsedDocument.success) {
    throw invalidJsonApiResponse("program studi");
  }

  const included = parsedDocument.data.included as JsonApiResource[];

  return parsedDocument.data.data.map((resource) => {
    const normalized = normalizedStudyProgramSchema.safeParse(
      normalizeResource(resource, included),
    );
    if (!normalized.success) {
      throw invalidJsonApiResponse("relationship fakultas program studi");
    }

    return {
      id: normalized.data.id,
      name: normalized.data.name,
      code: normalized.data.code,
      level: normalized.data.level,
      accreditation: normalized.data.accreditation,
      faculty: {
        id: normalized.data.faculty.id,
        name: normalized.data.faculty.name,
        code: normalized.data.faculty.code,
      },
    };
  });
}

export function mapVillageDocument(input: unknown): MasterVillage[] {
  const parsedDocument = villageDocumentSchema.safeParse(input);
  if (!parsedDocument.success) {
    throw invalidJsonApiResponse("wilayah Indonesia");
  }

  const included = parsedDocument.data.included as JsonApiResource[];

  return parsedDocument.data.data.map((resource) => {
    const normalized = normalizedVillageSchema.safeParse(
      normalizeResource(resource, included),
    );
    if (!normalized.success) {
      throw invalidJsonApiResponse("relationship wilayah Indonesia");
    }

    const village = normalized.data;
    return {
      id: village.id,
      code: village.code,
      name: village.name,
      district: {
        id: village.district.id,
        code: village.district.code,
        name: village.district.name,
        regency: {
          id: village.district.regency.id,
          code: village.district.regency.code,
          name: village.district.regency.name,
          province: {
            id: village.district.regency.province.id,
            code: village.district.regency.province.code,
            name: village.district.regency.province.name,
          },
        },
      },
    };
  });
}

function invalidJsonApiResponse(resourceName: string) {
  return new ApiError(
    `Format JSON:API ${resourceName} dari backend tidak sesuai kontrak.`,
    502,
    {},
  );
}
