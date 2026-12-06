// Vercel serverless function — validates a Substack member access code against a
// server-side env var. The real code never ships to the browser.
//
// Set this in Vercel → Settings → Environment Variables (NOT prefixed VITE_):
//   SUBSTACK_ACCESS_CODE — the code you post to your paid Substack subscribers.
//
// Rotate the code anytime: devices holding the old one re-validate here, get a
// 401, and are simply asked for the new code.

import { readJsonBody } from "./_body.mjs";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const expected = (process.env.SUBSTACK_ACCESS_CODE ?? "").trim();
  if (!expected) {
    res.status(503).json({ ok: false, error: "Member access is not configured yet." });
    return;
  }

  const body = await readJsonBody(req);
  const code = String(body.code ?? "").trim();
  if (code && equals(code.toLowerCase(), expected.toLowerCase())) {
    res.status(200).json({ ok: true });
    return;
  }

  res.status(401).json({ ok: false, error: "That code didn't match." });
}

// Constant-time comparison so the response timing doesn't leak the code.
function equals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
