import { ApiError } from "@/lib/api-error";
import { authenticationResponseSchema } from "@/schemas/auth.schema";
import type { AuthenticationResult } from "@/types/auth";

export function mapAuthenticationResponse(
  input: unknown,
  fallbackEmail: string,
): AuthenticationResult {
  const parsedResponse = authenticationResponseSchema.safeParse(input);
  if (!parsedResponse.success) {
    throw new ApiError(
      "Format respons authentication dari backend tidak sesuai kontrak.",
      502,
      {},
    );
  }

  const response = parsedResponse.data;
  const attributes = response.data.attributes;
  const relatedUserId = response.data.relationships?.user?.data.id;
  const admissionPeriodId =
    response.data.relationships?.admissionPeriod?.data?.id;
  const admissionPathId = response.data.relationships?.admissionPath?.data?.id;
  const classScheduleId =
    response.data.relationships?.classSchedule?.data?.id;
  const studyProgramChoiceData =
    response.data.relationships?.studyProgramChoices?.data[0];
  const includedUser = response.included.find(
    (item) =>
      item.type === "users" && (!relatedUserId || item.id === relatedUserId),
  );
  const email =
    typeof includedUser?.attributes?.email === "string"
      ? includedUser.attributes.email
      : fallbackEmail;
  const token = response.meta.token;

  const studyProgramChoice = response.included.find(
    (item) =>
      item.type === "pmb_study_program_choices" &&
      studyProgramChoiceData?.id === item.id,
  );
  const masterStudyProgramId = getRelatedResourceId(
    studyProgramChoice,
    "studyProgram",
  );
  const masterStudyProgram = response.included.find(
    (item) =>
      item.type === "master_study_programs" && masterStudyProgramId === item.id,
  );
  const admissionPeriod = response.included.find(
    (item) =>
      item.type === "master_admission_periods" &&
      admissionPeriodId === item.id,
  );
  const admissionPath = response.included.find(
    (item) =>
      item.type === "master_admission_paths" && admissionPathId === item.id,
  );
  const classSchedule = response.included.find(
    (item) =>
      item.type === "master_class_schedules" && classScheduleId === item.id,
  );

  const selection =
    masterStudyProgram && studyProgramChoiceData
      ? {
          level:
            getStringAttribute(masterStudyProgram, "level") ||
            "Jenjang belum tersedia",
          faculty: "",
          programId: masterStudyProgramId ?? "",
          programName: getStringAttribute(masterStudyProgram, "name"),
          studySystemId: classScheduleId ?? "",
          studySystem: getStringAttribute(classSchedule, "name"),
          admissionPathId: admissionPathId ?? "",
          admissionPathName: getStringAttribute(admissionPath, "name"),
          admissionPathDescription: getStringAttribute(
            admissionPath,
            "description",
          ),
          waveId: admissionPeriodId ?? "",
          waveName: getStringAttribute(admissionPeriod, "name"),
          registrationFee: 0,
        }
      : undefined;

  return {
    token,
    user: {
      id: includedUser?.id ?? relatedUserId ?? response.data.id,
      email,
      fullName: attributes.full_name,
      phone: attributes.phone,
    },
    applicant: {
      accountId: response.data.id,
      applicantNumber: attributes.registration_number,
      fullName: attributes.full_name,
      email,
      whatsapp: attributes.phone,
      status: "Menunggu Pembayaran",
      registeredAt: attributes.created_at,
    },
    selection,
  };
}

function getStringAttribute(
  resource: { attributes?: Record<string, unknown> } | undefined,
  attribute: string,
) {
  const value = resource?.attributes?.[attribute];
  return typeof value === "string" ? value : "";
}

function getRelatedResourceId(
  resource:
    | { relationships?: Record<string, unknown> }
    | undefined,
  relationshipName: string,
) {
  const relationship = resource?.relationships?.[relationshipName];
  if (!relationship || typeof relationship !== "object") {
    return undefined;
  }

  const data = (relationship as { data?: unknown }).data;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return undefined;
  }

  const id = (data as { id?: unknown }).id;
  return typeof id === "string" ? id : undefined;
}
