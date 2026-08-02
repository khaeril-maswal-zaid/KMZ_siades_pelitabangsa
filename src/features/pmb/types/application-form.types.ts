export type Citizenship = "WNI" | "WNA";

export type PersonalData = {
  citizenship: Citizenship;
  country: string;
  identityNumber: string;
  fullName: string;
  birthPlace: string;
  birthDate: string;
  gender: string;
  religion: string;
};

export type AddressData = {
  villageId: string;
  villageName: string;
  district: string;
  city: string;
  province: string;
  postalCode: string;
  fullAddress: string;
};

export type EducationData = {
  nisn: string;
  major: string;
  graduationYear: string;
  npsn: string;
  schoolName: string;
  schoolAddress: string;
  manualSchool: boolean;
};

export type ApplicationFormDraft = {
  personal: PersonalData;
  address: AddressData;
  education: EducationData;
  lastStep: number;
  updatedAt: string | null;
};

export type ApplicationSubmission = {
  applicantNumber: string;
  status: "Jadwal Seleksi Tes Potensi Akademik";
  submittedAt: string;
  submissionNumber: string;
};

export type VillageOption = {
  id: string;
  name: string;
  district: string;
  city: string;
  province: string;
  postalCode: string;
};

export type SchoolLookupResult = {
  npsn: string;
  name: string;
  address: string;
};
