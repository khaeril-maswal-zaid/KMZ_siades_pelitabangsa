import type { StudySelection } from "@/features/pmb/types/registration.types";

export function hasStudyProgramSelection(
  selection: StudySelection | null,
): selection is StudySelection {
  return Boolean(selection?.programId && selection.programName);
}

export function hasCompleteStudySelection(
  selection: StudySelection | null,
): selection is StudySelection {
  return Boolean(
    hasStudyProgramSelection(selection) &&
      selection.studySystemId &&
      selection.admissionPathId,
  );
}
