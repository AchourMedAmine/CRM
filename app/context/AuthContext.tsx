'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { findAccount } from '../data/accounts';

export type Role = 'admin' | 'broker';

export interface User {
  id: string; // 'admin' or a broker id like 'b1'
  name: string;
  email: string;
  role: Role;
  avatar: string;
}

export type SignInResult = { ok: true } | { ok: false; error: string };

interface AuthContextType {
  user: User | null;
  /** False until the stored session has been read on the client. */
  ready: boolean;
  signIn: (email: string, password: string, expectedRole: Role) => SignInResult;
  logout: () => void;
}

const STORAGE_KEY = 'bfs-crm-session';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored) as User);
    } catch {
      // Ignore unreadable sessions and start signed out.
    }
    setReady(true);
  }, []);

  const signIn = (email: string, password: string, expectedRole: Role): SignInResult => {
    const account = findAccount(email, password);
    if (!account) return { ok: false, error: 'Incorrect email or password.' };
    if (account.role !== expectedRole) {
      return {
        ok: false,
        error:
          expectedRole === 'broker'
            ? 'This account is not a broker account.'
            : 'This account does not have administrator access.',
      };
    }
    const next: User = {
      id: account.userId,
      name: account.name,
      email: account.email,
      role: account.role,
      avatar: account.avatar,
    };
    setUser(next);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Session persistence is best-effort.
    }
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clean up.
    }
  };

  return (
    <AuthContext.Provider value={{ user, ready, signIn, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
