import type { PmbLandingData } from "@/features/pmb/types/pmb.types";
import type { StudySelection } from "@/features/pmb/types/registration.types";

const levelOrder = ["D3", "D4", "S1", "S2"];

export function getStudyLevels(data: Pick<PmbLandingData, "programs">) {
  return Array.from(new Set(data.programs.map((program) => program.level))).sort(
    (first, second) =>
      levelOrder.indexOf(first) - levelOrder.indexOf(second),
  );
}

export function getFaculties(data: PmbLandingData, level: string) {
  return Array.from(
    new Set(
      data.programs
        .filter((program) => program.level === level)
        .map((program) => program.faculty),
    ),
  );
}

export function getPrograms(
  data: PmbLandingData,
  level: string,
  faculty: string,
) {
  return data.programs.filter(
    (program) =>
      program.level === level && program.faculty === faculty,
  );
}

export function resolveStudySelection(
  data: PmbLandingData,
  programId: string,
): StudySelection | null {
  const program = data.programs.find((item) => item.id === programId);

  if (!program) {
    return null;
  }

  return {
    level: program.level,
    faculty: program.faculty,
    programId: program.id,
    programName: program.name,
    studySystemId: "",
    studySystem: "",
    admissionPathId: "",
    admissionPathName: "",
    admissionPathDescription: "",
    waveId: data.activeWave.id,
    waveName: data.activeWave.name,
    registrationFee: data.registrationFee,
  };
}
