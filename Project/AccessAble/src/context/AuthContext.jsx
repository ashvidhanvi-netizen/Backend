import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  getDemoUsers,
  saveDemoUsers,
  getStoredSession,
  setStoredSession,
  clearStoredSession,
} from '../services/storage';
import { hashDemoPassword, validateEmail } from '../utils/auth';

const AuthContext = createContext(null);

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [remembered, setRemembered] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const session = getStoredSession();
    if (session?.userId) {
      const users = getDemoUsers();
      const found = users.find((u) => u.id === session.userId);
      if (found) {
        setUser(sanitizeUser(found));
        setRemembered(Boolean(session.rememberMe));
      } else {
        clearStoredSession();
      }
    }
    setInitializing(false);
  }, []);

  const register = useCallback(async ({ fullName, email, password }) => {
    const trimmedName = String(fullName || '').trim();
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (trimmedName.length < 2) {
      return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
    }
    const emailError = validateEmail(normalizedEmail);
    if (emailError) return { ok: false, error: emailError };

    if (String(password || '').length < 8) {
      return { ok: false, error: 'Password must be at least 8 characters long.' };
    }

    const users = getDemoUsers();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return {
        ok: false,
        error: 'An account with this email already exists in this browser. Please sign in instead.',
      };
    }

    const passwordHash = await hashDemoPassword(password);
    const newUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      fullName: trimmedName,
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    saveDemoUsers([...users, newUser]);
    return { ok: true, user: sanitizeUser(newUser) };
  }, []);

  const login = useCallback(async ({ email, password, rememberMe = false }) => {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const emailError = validateEmail(normalizedEmail);
    if (emailError) return { ok: false, error: emailError };
    if (!password) return { ok: false, error: 'Please enter your password.' };

    const users = getDemoUsers();
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!found) {
      return {
        ok: false,
        error:
          'No demonstration account was found for that email. Please create an account first.',
      };
    }

    const candidateHash = await hashDemoPassword(password);
    if (candidateHash !== found.passwordHash) {
      return {
        ok: false,
        error: 'Incorrect email or password. Please check your credentials and try again.',
      };
    }

    const session = {
      userId: found.id,
      email: found.email,
      loggedInAt: new Date().toISOString(),
    };
    setStoredSession(session, rememberMe);
    setUser(sanitizeUser(found));
    setRemembered(Boolean(rememberMe));
    return { ok: true, user: sanitizeUser(found) };
  }, []);

  const logout = useCallback(() => {
    clearStoredSession();
    setUser(null);
    setRemembered(false);
  }, []);

  const resetPasswordDemo = useCallback(async ({ email, newPassword }) => {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const emailError = validateEmail(normalizedEmail);
    if (emailError) return { ok: false, error: emailError };
    if (String(newPassword || '').length < 8) {
      return { ok: false, error: 'New password must be at least 8 characters long.' };
    }

    const users = getDemoUsers();
    const index = users.findIndex((u) => u.email.toLowerCase() === normalizedEmail);
    if (index === -1) {
      return {
        ok: false,
        error: 'No registered demonstration account found with that email in this browser.',
      };
    }

    const passwordHash = await hashDemoPassword(newPassword);
    const updated = [...users];
    updated[index] = {
      ...updated[index],
      passwordHash,
      passwordUpdatedAt: new Date().toISOString(),
    };
    saveDemoUsers(updated);
    return { ok: true };
  }, []);

  const checkDemoEmailExists = useCallback((email) => {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    return getDemoUsers().some((u) => u.email.toLowerCase() === normalizedEmail);
  }, []);

  const updateProfile = useCallback(
    ({ fullName, email }) => {
      if (!user) return { ok: false, error: 'Not signed in.' };
      const trimmedName = String(fullName || '').trim();
      const normalizedEmail = String(email || '').trim().toLowerCase();

      if (trimmedName.length < 2) {
        return { ok: false, error: 'Full name must be at least 2 characters.' };
      }
      const emailError = validateEmail(normalizedEmail);
      if (emailError) return { ok: false, error: emailError };

      const users = getDemoUsers();
      const conflict = users.some(
        (u) => u.id !== user.id && u.email.toLowerCase() === normalizedEmail
      );
      if (conflict) {
        return { ok: false, error: 'Another demonstration account already uses that email.' };
      }

      const updatedUsers = users.map((u) =>
        u.id === user.id ? { ...u, fullName: trimmedName, email: normalizedEmail } : u
      );
      saveDemoUsers(updatedUsers);
      const updatedUser = updatedUsers.find((u) => u.id === user.id);
      if (updatedUser) {
        setUser(sanitizeUser(updatedUser));
        const session = getStoredSession();
        if (session) {
          setStoredSession({ ...session, email: normalizedEmail }, remembered);
        }
      }
      return { ok: true, user: sanitizeUser(updatedUser) };
    },
    [user, remembered]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        remembered,
        initializing,
        register,
        login,
        logout,
        resetPasswordDemo,
        checkDemoEmailExists,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
