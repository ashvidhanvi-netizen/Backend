import React, { createContext, useCallback, useContext, useState } from 'react';
import {
  checkDemoResetRequest,
  clearDemoSession,
  getStoredDemoSession,
  loginDemoUser,
  registerDemoUser,
} from '../utils/demoAuth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredDemoSession());

  const login = useCallback(({ email, password, remember = true }) => {
    const sessionUser = loginDemoUser({ email, password, remember });
    setUser(sessionUser);
    return sessionUser;
  }, []);

  const register = useCallback(({ fullName, email, password }) => {
    return registerDemoUser({ fullName, email, password });
  }, []);

  const requestPasswordResetDemo = useCallback((email) => {
    return checkDemoResetRequest(email);
  }, []);

  const signOut = useCallback(() => {
    clearDemoSession();
    setUser(null);
  }, []);

  const updateDisplayName = useCallback((nextName) => {
    const clean = String(nextName || '').trim();
    if (!clean) return;
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, displayName: clean };
      try {
        const key = 'decisiondesk_demo_session_v1';
        if (window.localStorage.getItem(key)) {
          window.localStorage.setItem(key, JSON.stringify(updated));
        }
        if (window.sessionStorage.getItem(key)) {
          window.sessionStorage.setItem(key, JSON.stringify(updated));
        }
        const usersKey = 'decisiondesk_demo_users_v1';
        const rawUsers = window.localStorage.getItem(usersKey);
        if (rawUsers) {
          const parsed = JSON.parse(rawUsers);
          if (Array.isArray(parsed)) {
            const nextUsers = parsed.map((u) =>
              u.uid === prev.uid ? { ...u, displayName: clean } : u
            );
            window.localStorage.setItem(usersKey, JSON.stringify(nextUsers));
          }
        }
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: false,
        isAuthenticated: Boolean(user),
        login,
        register,
        requestPasswordResetDemo,
        updateDisplayName,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
