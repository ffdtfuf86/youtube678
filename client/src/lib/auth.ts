// Simple username-based authentication (no Firebase)
export interface AuthUser {
  id: string;
  displayName: string;
}

const AUTH_KEY = 'studyconnect_user';

export function getAuthUser(): AuthUser | null {
  const stored = localStorage.getItem(AUTH_KEY);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function setAuthUser(displayName: string): AuthUser {
  const user: AuthUser = {
    id: crypto.randomUUID(),
    displayName,
  };
  
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  return user;
}

export function clearAuthUser(): void {
  localStorage.removeItem(AUTH_KEY);
}
