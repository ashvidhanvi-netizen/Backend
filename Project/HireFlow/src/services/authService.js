/**
 * Simulated frontend authentication & demo registration service.
 * IMPORTANT: For demonstration only. Real password hashing, JWT tokens,
 * and server-side RBAC enforcement must live in the future backend API.
 */

import { USER_ROLES } from '../data/constants';
import { STORAGE_KEYS, loadItem, saveItem, removeItem } from './storageService';

export function getSavedSession() {
  const localSession = loadItem(STORAGE_KEYS.SESSION, null);
  if (localSession) return localSession;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function persistSession(session, rememberMe = true) {
  if (!session) {
    removeItem(STORAGE_KEYS.SESSION);
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch {
      // ignore storage errors
    }
    return;
  }
  if (rememberMe) {
    saveItem(STORAGE_KEYS.SESSION, session);
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch {
      // ignore storage errors
    }
  } else {
    removeItem(STORAGE_KEYS.SESSION);
    try {
      window.sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
    } catch {
      saveItem(STORAGE_KEYS.SESSION, session);
    }
  }
}

export function authenticateDemoUser({ email, password, users, companies }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const matchedUser = users.find(
    (u) => u.email.toLowerCase() === cleanEmail && u.password === password
  );

  if (!matchedUser) {
    return { ok: false, error: 'Invalid email or password. Check demo credentials or register a company.' };
  }

  if (matchedUser.status !== 'Active') {
    return { ok: false, error: 'This demo user account is currently deactivated.' };
  }

  if (matchedUser.role !== USER_ROLES.PLATFORM_ADMIN) {
    const company = companies.find((c) => c.id === matchedUser.companyId);
    if (!company) {
      return { ok: false, error: 'Associated company workspace could not be found.' };
    }
    if (company.status !== 'Active') {
      return { ok: false, error: `Company workspace "${company.name}" is currently suspended.` };
    }
  }

  const defaultCompanyId =
    matchedUser.role === USER_ROLES.PLATFORM_ADMIN
      ? companies[0]?.id || ''
      : matchedUser.companyId;

  return {
    ok: true,
    session: {
      userId: matchedUser.id,
      role: matchedUser.role,
      activeCompanyId: defaultCompanyId,
      loggedInAt: new Date().toISOString(),
    },
  };
}

export function validateCompanyRegistration(form, existingCompanies, existingUsers) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!form.companyName.trim() || form.companyName.trim().length < 2) {
    errors.companyName = 'Company name is required (at least 2 characters).';
  }
  if (!form.companyEmail.trim() || !emailRegex.test(form.companyEmail.trim())) {
    errors.companyEmail = 'Enter a valid company email address.';
  }
  if (!form.industry.trim()) {
    errors.industry = 'Please select an industry.';
  }
  if (!form.companyLocation.trim()) {
    errors.companyLocation = 'Company location is required.';
  }
  if (!form.adminName.trim() || form.adminName.trim().length < 2) {
    errors.adminName = 'HR administrator name is required.';
  }
  if (!form.adminEmail.trim() || !emailRegex.test(form.adminEmail.trim())) {
    errors.adminEmail = 'Enter a valid administrator email address.';
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  const duplicateCompany = existingCompanies.some(
    (c) =>
      c.name.toLowerCase() === form.companyName.trim().toLowerCase() ||
      c.email.toLowerCase() === form.companyEmail.trim().toLowerCase()
  );
  if (duplicateCompany) {
    errors.companyName =
      'A company with this name or email is already registered in HireFlow.';
  }

  const duplicateEmail = existingUsers.some(
    (u) => u.email.toLowerCase() === form.adminEmail.trim().toLowerCase()
  );
  if (duplicateEmail) {
    errors.adminEmail = 'This administrator email is already registered.';
  }

  return errors;
}
