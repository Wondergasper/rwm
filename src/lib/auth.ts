import type { Session, UserRole } from '../types';

interface LoginValues {
  email: string;
  password: string;
}

type LoginValidationResult =
  | { ok: true; errors: Record<string, never> }
  | { ok: false; errors: Partial<Record<keyof LoginValues, string>> };

export function validateLogin(values: LoginValues): LoginValidationResult {
  const errors: Partial<Record<keyof LoginValues, string>> = {};

  if (!values.email.trim()) errors.email = 'Email is required';
  if (!values.password.trim()) errors.password = 'Password is required';

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, errors: {} };
}

export function createAuthenticatedSession(role: UserRole): Session {
  return { isAuthenticated: true, role };
}

export function canAccessDashboard(session: Session | null): session is Session {
  return session?.isAuthenticated === true && session.role === 'agent';
}

export function canAccessTenantDashboard(session: Session | null): session is Session {
  return session?.isAuthenticated === true && session.role === 'tenant';
}
