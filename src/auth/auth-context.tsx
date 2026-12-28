'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { clearAuthUser, MOCK_AUTH_USER, readAuthUser, saveAuthUser, type AuthUser } from './auth-user';

type AuthContextValue = {
  user: AuthUser | null;
  ready: boolean;
  loginUser: (user?: Partial<AuthUser>) => void;
  logoutUser: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(readAuthUser());
    setReady(true);
  }, []);

  const loginUser = useCallback((next?: Partial<AuthUser>) => {
    const value = { ...MOCK_AUTH_USER, ...next };
    saveAuthUser(value);
    setUser(value);
  }, []);

  const logoutUser = useCallback(() => {
    clearAuthUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, ready, loginUser, logoutUser }),
    [user, ready, loginUser, logoutUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
