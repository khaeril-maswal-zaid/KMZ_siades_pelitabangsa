export type MasterFaculty = {
  id: string;
  name: string;
  code: string;
};

export type MasterStudyProgram = {
  id: string;
  name: string;
  code: string;
  level: string;
  accreditation: string;
  faculty: MasterFaculty;
};

export type MasterClassSchedule = {
  id: string;
  name: string;
  campus: string;
  session: string;
};

export type MasterAdmissionPath = {
  id: string;
  code: string;
  name: string;
  description: string;
};

export type MasterProvince = {
  id: string;
  code: string;
  name: string;
};

export type MasterRegency = {
  id: string;
  code: string;
  name: string;
  province: MasterProvince;
};

export type MasterDistrict = {
  id: string;
  code: string;
  name: string;
  regency: MasterRegency;
};

export type MasterVillage = {
  id: string;
  code: string;
  name: string;
  district: MasterDistrict;
};
