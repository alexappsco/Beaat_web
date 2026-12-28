import { AUTH_SESSION_KEY } from './constants';
import type { AuthFlow } from './types';

export type PendingAuthSession = {
  flow: AuthFlow;
  identifier: string;
  name?: string;
};

export function savePendingAuth(session: PendingAuthSession) {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

export function readPendingAuth(): PendingAuthSession | null {
  if (typeof window === 'undefined') return null;

  const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as PendingAuthSession;
  } catch {
    return null;
  }
}

export function clearPendingAuth() {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(AUTH_SESSION_KEY);
}
