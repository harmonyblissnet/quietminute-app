// Vercel serverless function — preview-only unlock for manual testing of The
// Daily Practice without a Gumroad purchase.
//
// It grants access ONLY on non-production deployments (VERCEL_ENV !== "production").
// On production it always returns 401, so it can never unlock the live app and any
// preview unlock is revoked there on re-validation. The code defaults to a
// committed value (safe, because it is inert in production); override it per
// environment with PREVIEW_ACCESS_CODE. Logic + tests live in api/_preview.ts.

import { evaluatePreview } from "./_preview";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const code = String(req.body?.code ?? "");
  const expected = process.env.PREVIEW_ACCESS_CODE || "quiet-preview";
  const result = evaluatePreview(process.env.VERCEL_ENV, code, expected);

  if (result === "ok") {
    res.status(200).json({ ok: true });
  } else if (result === "blocked") {
    res.status(401).json({ ok: false, error: "Preview access is not available on the live site." });
  } else {
    res.status(401).json({ ok: false, error: "That preview code didn't match." });
  }
}
