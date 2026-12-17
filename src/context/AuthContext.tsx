import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { getCurrentAppUser, subscribeToAuth } from '../services/authService';
import type { AppUser } from '../types';

export interface AuthContextValue {
  user: AppUser | null;
  initializing: boolean;
  refreshUser: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/** Giris yapmis kullaniciyi tum uygulamaya saglar. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  // Kayit sonrasi displayName guncellenince kullaniciyi yeniden okur.
  const refreshUser = useCallback(() => {
    const current = getCurrentAppUser();
    setUser(current ? { ...current } : null);
  }, []);

  const value = useMemo(
    () => ({ user, initializing, refreshUser }),
    [user, initializing, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
