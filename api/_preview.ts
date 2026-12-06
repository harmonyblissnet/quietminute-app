// Preview-only access logic, kept pure so it can be unit-tested (tests/preview.test.ts).
//
// Security model: access is granted ONLY on a non-production Vercel deployment.
// Vercel sets process.env.VERCEL_ENV to "production" | "preview" | "development"
// per deployment, server-side, where the client cannot influence it. On
// production this always returns "blocked" — so even the correct code can never
// unlock the live app, and any preview unlock copied to a production device is
// revoked on its next online re-validation (the handler returns 401 for blocked).

export type PreviewResult = "ok" | "denied" | "blocked";

export function evaluatePreview(
  vercelEnv: string | undefined,
  code: string,
  expected: string,
): PreviewResult {
  if (vercelEnv === "production") return "blocked";
  const a = code.trim().toLowerCase();
  const b = expected.trim().toLowerCase();
  if (a.length > 0 && b.length > 0 && constantEquals(a, b)) return "ok";
  return "denied";
}

// Constant-time comparison so response timing doesn't leak the code.
function constantEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
