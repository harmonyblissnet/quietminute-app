// Preview-only access logic. Plain-JS .mjs so ESM resolution is identical in Node,
// the tests, and on Vercel (see _body.mjs for why).
//
// Security model: grant ONLY on a non-production Vercel deployment. Vercel sets
// process.env.VERCEL_ENV to "production" | "preview" | "development" per
// deployment, server-side, where the client cannot influence it. On production
// this always returns "blocked" — the correct code can never unlock the live app,
// and any preview unlock copied to production is revoked on re-validation (the
// handler returns 401 for "blocked").

export function evaluatePreview(vercelEnv, code, expected) {
  if (vercelEnv === "production") return "blocked";
  const a = String(code ?? "").trim().toLowerCase();
  const b = String(expected ?? "").trim().toLowerCase();
  if (a.length > 0 && b.length > 0 && constantEquals(a, b)) return "ok";
  return "denied";
}

function constantEquals(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
