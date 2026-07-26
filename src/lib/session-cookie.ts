// A non-sensitive, client-set cookie that only signals "the user appears
// logged in" so `proxy.ts` can gate routes without seeing the actual token
// (which lives in sessionStorage / axios memory, out of the server's reach).
const SESSION_COOKIE = "pms_session";

export function markSessionActive(): void {
  document.cookie = `${SESSION_COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 7}; samesite=lax`;
}

export function clearSessionCookie(): void {
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; samesite=lax`;
}
