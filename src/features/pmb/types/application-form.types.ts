export type Citizenship = "WNI" | "WNA";

export type PersonalData = {
  citizenship: Citizenship;
  identityNumber: string;
  nisn: string;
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
  country: string;
  fullAddress: string;
};

export type EducationData = {
  major: string;
  graduationYear: string;
  npsn: string;
  schoolName: string;
  schoolAddress: string;
  manualSchool: boolean;
};

export type ParentData = {
  fatherName: string;
  motherName: string;
};

export type ApplicationFormDraft = {
  personal: PersonalData;
  address: AddressData;
  education: EducationData;
  parents: ParentData;
  lastStep: number;
  updatedAt: string | null;
};

export type ApplicationSubmission = {
  status: "Menunggu Verifikasi Administrasi";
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
