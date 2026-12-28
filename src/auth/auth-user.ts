import { AUTH_USER_KEY } from './constants';

export type AuthUser = {
  name: string;
  avatar: string;
  verified: boolean;
  memberSince: string;
};

export const MOCK_AUTH_USER: AuthUser = {
  name: 'أحمد بن فهد',
  avatar: '/imgs/avatar-ahmed.png',
  verified: true,
  memberSince: '2021',
};

export function saveAuthUser(user: AuthUser) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}

export function readAuthUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;

  const raw = localStorage.getItem(AUTH_USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function clearAuthUser() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(AUTH_USER_KEY);
}
