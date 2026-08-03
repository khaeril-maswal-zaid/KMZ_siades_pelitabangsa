import {
  mapAdmissionPathDocument,
  mapClassScheduleDocument,
  mapStudyProgramDocument,
  mapVillageDocument,
} from "@/features/pmb/mappers/master-data.mapper";
import type {
  MasterAdmissionPath,
  MasterClassSchedule,
  MasterStudyProgram,
  MasterVillage,
} from "@/features/pmb/types/master-data.types";
import api from "@/lib/axios";

export async function getMasterClassSchedules(): Promise<
  MasterClassSchedule[]
> {
  const response = await api.get<unknown>("/master/sistem-kuliah");
  return mapClassScheduleDocument(response.data);
}

export async function getMasterAdmissionPaths(): Promise<
  MasterAdmissionPath[]
> {
  const response = await api.get<unknown>("/master/jalur-pendaftaran");
  return mapAdmissionPathDocument(response.data);
}

export async function getMasterStudyPrograms(): Promise<MasterStudyProgram[]> {
  const response = await api.get<unknown>("/master/studi-program", {
    params: { include: "faculty" },
  });

  return mapStudyProgramDocument(response.data);
}

export async function searchMasterVillages(
  query: string,
): Promise<MasterVillage[]> {
  const normalizedQuery = query.trim();
  if (normalizedQuery.length < 2) {
    return [];
  }

  const response = await api.get<unknown>(
    `/master/wilayah-indonesia/${encodeURIComponent(normalizedQuery)}`,
    { params: { include: "district" } },
  );

  return mapVillageDocument(response.data);
}
