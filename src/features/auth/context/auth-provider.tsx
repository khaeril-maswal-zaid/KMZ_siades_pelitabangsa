"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { AUTH_UNAUTHORIZED_EVENT, auth } from "@/lib/auth";
import type { AuthUser } from "@/types/auth";

type AuthContextValue = {
  isReady: boolean;
  isAuthenticated: boolean;
  user: AuthUser | null;
  establishSession: (token: string, user: AuthUser) => void;
  clearSession: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const isAuthenticated = useSyncExternalStore(
    auth.subscribe,
    auth.isAuthenticated,
    () => false,
  );
  const isReady = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const clearSession = useCallback(() => {
    auth.removeToken();
    setUser(null);
  }, []);

  useEffect(() => {
    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, clearSession);
    return () =>
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, clearSession);
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isReady,
      isAuthenticated,
      user,
      establishSession: (token, nextUser) => {
        auth.setToken(token);
        setUser(nextUser);
      },
      clearSession,
    }),
    [clearSession, isAuthenticated, isReady, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return context;
}
