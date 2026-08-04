"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { registrationStorageSchema } from "@/features/pmb/schemas/registration.schema";
import type {
  ApplicationFormDraft,
  ApplicationSubmission,
} from "@/features/pmb/types/application-form.types";
import type {
  PaymentBankId,
  PaymentReceipt,
  VirtualAccount,
} from "@/features/pmb/types/payment.types";
import type {
  ApplicantSession,
  RegistrationState,
  StudySelection,
} from "@/features/pmb/types/registration.types";
import {
  emptyApplicationFormDraft,
  emptyPaymentState,
} from "@/features/pmb/utils/application-form.defaults";

const STORAGE_KEY = "arunika_pmb_registration_v1";

type PmbRegistrationContextValue = RegistrationState & {
  isReady: boolean;
  setSelection: (selection: StudySelection) => void;
  completeRegistration: (
    applicant: ApplicantSession,
    selection?: StudySelection,
  ) => void;
  selectPaymentBank: (bankId: PaymentBankId) => void;
  setVirtualAccount: (virtualAccount: VirtualAccount) => void;
  completePayment: (receipt: PaymentReceipt) => void;
  setFormDraft: (draft: ApplicationFormDraft) => void;
  submitApplication: (submission: ApplicationSubmission) => void;
  clearRegistration: () => void;
};

const initialState: RegistrationState = {
  selection: null,
  applicant: null,
  payment: emptyPaymentState,
  formDraft: emptyApplicationFormDraft,
  formSubmission: null,
};

const PmbRegistrationContext =
  createContext<PmbRegistrationContextValue | null>(null);

export function PmbRegistrationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RegistrationState>(initialState);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    const hydrationTimer = window.setTimeout(() => {
      if (storedValue) {
        try {
          const parsedState = registrationStorageSchema.parse(
            JSON.parse(storedValue),
          );
          setState(parsedState);
        } catch {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      }

      setIsReady(true);
    }, 0);

    return () => window.clearTimeout(hydrationTimer);
  }, []);

  useEffect(() => {
    if (isReady) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [isReady, state]);

  const value = useMemo<PmbRegistrationContextValue>(
    () => ({
      ...state,
      isReady,
      setSelection: (selection) =>
        setState((current) => {
          const selectionChanged =
            current.selection &&
            (current.selection.programId !== selection.programId ||
              current.selection.studySystemId !== selection.studySystemId ||
              current.selection.admissionPathId !== selection.admissionPathId);

          return {
            ...current,
            selection,
            payment: selectionChanged ? emptyPaymentState : current.payment,
            formDraft: selectionChanged
              ? emptyApplicationFormDraft
              : current.formDraft,
            formSubmission: selectionChanged ? null : current.formSubmission,
            applicant:
              selectionChanged && current.applicant
                ? {
                    ...current.applicant,
                    status: "Menunggu Pembayaran",
                  }
                : current.applicant,
          };
        }),
      completeRegistration: (applicant, nextSelection) =>
        setState((current) => {
          const accountChanged =
            current.applicant &&
            current.applicant.accountId !== applicant.accountId;
          const canMergeSelection =
            !current.applicant ||
            current.applicant.accountId === applicant.accountId;
          const resolvedSelection = nextSelection
            ? canMergeSelection && current.selection
              ? mergeStudySelection(current.selection, nextSelection)
              : nextSelection
            : accountChanged
              ? null
              : current.selection;

          return accountChanged
            ? {
                ...initialState,
                applicant,
                selection: resolvedSelection,
              }
            : {
                ...current,
                applicant,
                selection: resolvedSelection,
              };
        }),
      selectPaymentBank: (bankId) =>
        setState((current) => ({
          ...current,
          payment:
            current.payment.selectedBankId === bankId
              ? current.payment
              : {
                  selectedBankId: bankId,
                  virtualAccount: null,
                  receipt: null,
                },
        })),
      setVirtualAccount: (virtualAccount) =>
        setState((current) => ({
          ...current,
          payment: {
            selectedBankId: virtualAccount.bankId,
            virtualAccount,
            receipt: null,
          },
        })),
      completePayment: (receipt) =>
        setState((current) => ({
          ...current,
          applicant: current.applicant
            ? { ...current.applicant, status: "Pembayaran Berhasil" }
            : current.applicant,
          payment: {
            selectedBankId: receipt.bankId,
            virtualAccount: current.payment.virtualAccount
              ? { ...current.payment.virtualAccount, status: "paid" }
              : null,
            receipt,
          },
        })),
      setFormDraft: (formDraft) =>
        setState((current) => ({ ...current, formDraft })),
      submitApplication: (formSubmission) =>
        setState((current) => ({
          ...current,
          applicant: current.applicant
            ? {
                ...current.applicant,
                applicantNumber: formSubmission.applicantNumber,
                status: "Jadwal Seleksi Tes Potensi Akademik",
              }
            : current.applicant,
          formSubmission,
        })),
      clearRegistration: () => setState(initialState),
    }),
    [isReady, state],
  );

  return (
    <PmbRegistrationContext.Provider value={value}>
      {children}
    </PmbRegistrationContext.Provider>
  );
}

export function usePmbRegistration() {
  const context = useContext(PmbRegistrationContext);

  if (!context) {
    throw new Error(
      "usePmbRegistration must be used within PmbRegistrationProvider.",
    );
  }

  return context;
}

function mergeStudySelection(
  current: StudySelection,
  incoming: StudySelection,
): StudySelection {
  return {
    level: incoming.level || current.level,
    faculty: incoming.faculty || current.faculty,
    programId: incoming.programId || current.programId,
    programName: incoming.programName || current.programName,
    studySystemId: incoming.studySystemId || current.studySystemId,
    studySystem: incoming.studySystem || current.studySystem,
    admissionPathId: incoming.admissionPathId || current.admissionPathId,
    admissionPathName:
      incoming.admissionPathName || current.admissionPathName,
    admissionPathDescription:
      incoming.admissionPathDescription || current.admissionPathDescription,
    waveId: incoming.waveId || current.waveId,
    waveName: incoming.waveName || current.waveName,
    registrationFee:
      incoming.registrationFee || current.registrationFee,
  };
}
