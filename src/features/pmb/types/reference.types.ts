export type AdmissionPathOption = {
  id: string;
  code?: string;
  name: string;
  description: string;
};

export type StudySystemOption = {
  id: string;
  name: string;
  campus: string;
  session: string;
};

export type RegistrationReferenceOptions = {
  studySystems: StudySystemOption[];
  admissionPaths: AdmissionPathOption[];
};

export type PersonalReferenceOptions = {
  countries: string[];
  religions: string[];
};
