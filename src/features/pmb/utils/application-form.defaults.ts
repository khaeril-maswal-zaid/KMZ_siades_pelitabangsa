import type { ApplicationFormDraft } from "@/features/pmb/types/application-form.types";
import type { PaymentState } from "@/features/pmb/types/payment.types";

export const emptyPaymentState: PaymentState = {
  selectedBankId: null,
  virtualAccount: null,
  receipt: null,
};

export const emptyApplicationFormDraft: ApplicationFormDraft = {
  personal: {
    citizenship: "WNI",
    identityNumber: "",
    nisn: "",
    fullName: "",
    birthPlace: "",
    birthDate: "",
    gender: "",
    religion: "",
  },
  address: {
    villageId: "",
    villageName: "",
    district: "",
    city: "",
    province: "",
    postalCode: "",
    country: "",
    fullAddress: "",
  },
  education: {
    major: "",
    graduationYear: "",
    npsn: "",
    schoolName: "",
    schoolAddress: "",
    manualSchool: false,
  },
  parents: {
    fatherName: "",
    motherName: "",
  },
  lastStep: 1,
  updatedAt: null,
};
