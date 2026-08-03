import { pmbLandingMockResponseSchema } from "@/features/pmb/schemas/pmb-landing.schema";
import type { MasterStudyProgram } from "@/features/pmb/types/master-data.types";
import type { PmbLandingData } from "@/features/pmb/types/pmb.types";

export function mapPmbLandingMockResponse(input: unknown): PmbLandingData {
  const { data } = pmbLandingMockResponseSchema.parse(input);

  return {
    campus: {
      institutionType: data.campus.institution_type,
      name: data.campus.name,
      description: data.campus.description,
      contact: {
        whatsappLabel: data.campus.contact.whatsapp_label,
        whatsappUrl: data.campus.contact.whatsapp_url,
        email: data.campus.contact.email,
        address: data.campus.contact.address,
        helpHours: data.campus.contact.help_hours,
      },
    },
    academicYear: data.academic_year,
    registrationFee: data.registration_fee,
    activeWave: data.active_wave,
    programs: data.programs,
    admissionSteps: data.admission_steps
      .toSorted((first, second) => first.order - second.order)
      .map((step) => ({
        id: step.id,
        order: step.order,
        icon: step.icon,
        title: step.title,
        description: step.description,
      })),
    faqs: data.faqs,
  };
}

const programAccents = ["blue", "cyan", "indigo", "sky"] as const;

export function mapMasterStudyProgramsToPmb(
  programs: MasterStudyProgram[],
): PmbLandingData["programs"] {
  return programs.map((program, index) => ({
    id: program.id,
    level: program.level,
    faculty: program.faculty.name,
    name: program.name,
    description: `${program.name} (${program.code}) dengan akreditasi ${program.accreditation}.`,
    accent: programAccents[index % programAccents.length],
  }));
}
