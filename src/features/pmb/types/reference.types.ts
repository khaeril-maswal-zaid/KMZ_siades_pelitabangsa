export type AdmissionPathOption = {
  id: string;
  name: string;
  description: string;
};

export type RegistrationReferenceOptions = {
  studySystems: string[];
  admissionPaths: AdmissionPathOption[];
};

export type PersonalReferenceOptions = {
  countries: string[];
  religions: string[];
};
