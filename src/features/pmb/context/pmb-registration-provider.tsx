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
  ApplicantSession,
  RegistrationState,
  StudySelection,
} from "@/features/pmb/types/registration.types";

const STORAGE_KEY = "arunika_pmb_registration_v1";

type PmbRegistrationContextValue = RegistrationState & {
  isReady: boolean;
  setSelection: (selection: StudySelection) => void;
  completeRegistration: (applicant: ApplicantSession) => void;
  clearRegistration: () => void;
};

const initialState: RegistrationState = {
  selection: null,
  applicant: null,
};

const PmbRegistrationContext =
  createContext<PmbRegistrationContextValue | null>(null);

export function PmbRegistrationProvider({
  children,
}: {
  children: ReactNode;
}) {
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
        setState((current) => ({ ...current, selection })),
      completeRegistration: (applicant) =>
        setState((current) => ({ ...current, applicant })),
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
