export type StudySelection = {
  level: string;
  faculty: string;
  programId: string;
  programName: string;
  studySystemId: string;
  studySystem: string;
  admissionPathId: string;
  admissionPathName: string;
  admissionPathDescription: string;
  waveId: string;
  waveName: string;
  registrationFee: number;
};

export type RegistrationPayload = {
  selection: StudySelection;
  account: {
    fullName: string;
    email: string;
    whatsapp: string;
    password: string;
  };
};

export type ApplicantSession = {
  accountId: string;
  applicantNumber: string | null;
  fullName: string;
  email: string;
  whatsapp: string;
  status: string;
  registeredAt: string;
};

export type RegistrationState = {
  selection: StudySelection | null;
  applicant: ApplicantSession | null;
  payment: PaymentState;
  formDraft: ApplicationFormDraft;
  formSubmission: ApplicationSubmission | null;
};

export type PmbProcessStep = {
  id: string;
  label: string;
  description: string;
  status: "completed" | "current" | "upcoming";
};

export type PmbDashboardData = {
  applicationStatus: string;
  paymentStatus: string;
  nextAction: string;
  processSteps: PmbProcessStep[];
};

export type PmbDashboardProgress = {
  paymentStatus: "unpaid" | "generated" | "paid";
  formSubmitted: boolean;
};
import type {
  ApplicationFormDraft,
  ApplicationSubmission,
} from "@/features/pmb/types/application-form.types";
import type { PaymentState } from "@/features/pmb/types/payment.types";
