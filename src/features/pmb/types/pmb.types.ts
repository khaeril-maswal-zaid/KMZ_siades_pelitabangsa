export type StudyProgram = {
  id: string;
  level: string;
  faculty: string;
  name: string;
  description: string;
  accent: "blue" | "cyan" | "indigo" | "sky";
};

export type AdmissionWave = {
  id: string;
  name: string;
  period: string;
  status: "active" | "upcoming" | "closed";
};

export type PmbLandingData = {
  academicYear: string;
  registrationFee: number;
  activeWave: AdmissionWave;
  programs: StudyProgram[];
};
