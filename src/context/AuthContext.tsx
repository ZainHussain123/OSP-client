"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import * as authService from "@/services/auth.service";
import { clearAccessToken, onUnauthorized, setAccessToken } from "@/lib/token-store";
import { clearSessionCookie, markSessionActive } from "@/lib/session-cookie";
import type { User } from "@/types";

interface AuthContextValue {
  user: User | null;
  isBootstrapping: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const router = useRouter();

  const handleUnauthorized = useCallback(() => {
    setUser(null);
    clearSessionCookie();
    router.push("/login");
  }, [router]);

  useEffect(() => {
    onUnauthorized(handleUnauthorized);
  }, [handleUnauthorized]);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        const { user: freshUser, accessToken } = await authService.refresh();
        if (cancelled) return;
        setAccessToken(accessToken);
        markSessionActive();
        setUser(freshUser);
      } catch {
        if (cancelled) return;
        clearAccessToken();
        clearSessionCookie();
        setUser(null);
      } finally {
        if (!cancelled) setIsBootstrapping(false);
      }
    }

    bootstrap();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { user: loggedInUser, accessToken } = await authService.login({ email, password });
    setAccessToken(accessToken);
    markSessionActive();
    setUser(loggedInUser);
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const { user: newUser, accessToken } = await authService.register({ name, email, password });
    setAccessToken(accessToken);
    markSessionActive();
    setUser(newUser);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      clearAccessToken();
      clearSessionCookie();
      setUser(null);
      router.push("/login");
    }
  }, [router]);

  const refreshUser = useCallback(async () => {
    const freshUser = await authService.getMe();
    setUser(freshUser);
  }, []);

  const value = useMemo(
    () => ({ user, isBootstrapping, login, register, logout, refreshUser }),
    [user, isBootstrapping, login, register, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
