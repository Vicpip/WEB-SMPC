import Cookies from "js-cookie";
import type { AdminUser } from "./types";

const TOKEN_COOKIE = "smpcw_token";
const USER_STORAGE_KEY = "smpcw_user";

export function getToken(): string | null {
  return Cookies.get(TOKEN_COOKIE) ?? null;
}

export function getUser(): AdminUser | null {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

export function setSession(token: string, user: AdminUser): void {
  Cookies.set(TOKEN_COOKIE, token, { expires: 1 });
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  Cookies.remove(TOKEN_COOKIE);
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}
