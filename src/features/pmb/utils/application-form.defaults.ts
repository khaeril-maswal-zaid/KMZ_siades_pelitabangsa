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
    country: "Indonesia",
    identityNumber: "",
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
    fullAddress: "",
  },
  education: {
    nisn: "",
    major: "",
    graduationYear: "",
    npsn: "",
    schoolName: "",
    schoolAddress: "",
    manualSchool: false,
  },
  lastStep: 1,
  updatedAt: null,
};
