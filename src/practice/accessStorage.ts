// Device-local unlock for The Daily Practice. No account, no email.
//
// Access is proven once — a Gumroad license key (verified server-side via the
// Gumroad license API) or a Substack member code (checked server-side against an
// env var) — and then remembered on THIS device. Nothing here is sent anywhere
// except that one-time verification; the record simply lets the practice reopen
// without asking again. Members are re-checked when the access code changes.

export type AccessRecord =
  | { method: "gumroad"; key: string; at: string }
  | { method: "substack"; code: string; at: string }
  | { method: "preview"; code: string; at: string }; // testing only; see api/preview-access.ts

const KEY = "tqm_daily_access";

export function getAccess(): AccessRecord | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AccessRecord) : null;
  } catch {
    return null;
  }
}

export function saveAccess(rec: AccessRecord): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(rec));
  } catch {
    // localStorage may be unavailable (private mode); access just won't persist.
  }
}

export function clearAccess(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
