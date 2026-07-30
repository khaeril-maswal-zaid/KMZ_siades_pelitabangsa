export type StudyProgram = {
  id: string;
  level: string;
  faculty: string;
  name: string;
  description: string;
  accent: ProgramAccent;
};

export type ProgramAccent = "blue" | "cyan" | "indigo" | "sky";

export type AdmissionWave = {
  id: string;
  name: string;
  period: string;
  status: "active" | "upcoming" | "closed";
};

export type CampusProfile = {
  institutionType: string;
  name: string;
  description: string;
  contact: {
    whatsappLabel: string;
    whatsappUrl: string;
    email: string;
    address: string;
    helpHours: string;
  };
};

export type PmbFaq = {
  id: string;
  question: string;
  answer: string;
};

export type AdmissionStep = {
  id: string;
  order: number;
  icon: "program" | "account" | "payment" | "form";
  title: string;
  description: string;
};

export type PmbLandingData = {
  campus: CampusProfile;
  academicYear: string;
  registrationFee: number;
  activeWave: AdmissionWave;
  programs: StudyProgram[];
  admissionSteps: AdmissionStep[];
  faqs: PmbFaq[];
};
