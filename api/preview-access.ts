// Vercel serverless function — preview-only unlock for manual testing of The
// Daily Practice without a Gumroad purchase.
//
// It grants access ONLY on non-production deployments: evaluatePreview() blocks
// when VERCEL_ENV === "production" (set server-side by Vercel per deployment).
// On production it always returns 401, so it can never unlock the live app, and
// any preview unlock is revoked there on re-validation. Logic + tests live in
// api/_preview.ts.
//
// A GET to this endpoint returns a small, non-sensitive diagnostic (the detected
// environment) so a browser visit can confirm the function is deployed and which
// VERCEL_ENV it sees.

import { evaluatePreview } from "./_preview.mjs";
import { readJsonBody } from "./_body.mjs";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function handler(req: any, res: any) {
  try {
    const env = process.env.VERCEL_ENV ?? "unset";

    if (req.method === "GET") {
      res.status(200).json({ ok: false, env, hint: "POST { code } to unlock (preview only)" });
      return;
    }
    if (req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed" });
      return;
    }

    const body = await readJsonBody(req);
    const code = String(body.code ?? "").trim();
    const expected = process.env.PREVIEW_ACCESS_CODE || "quiet-preview";
    const result = evaluatePreview(process.env.VERCEL_ENV, code, expected);

    if (result === "ok") {
      res.status(200).json({ ok: true });
    } else if (result === "blocked") {
      res.status(401).json({ ok: false, error: "Preview access is not available on the live site.", env });
    } else {
      res.status(401).json({ ok: false, error: "That preview code didn't match.", env, gotCode: code.length > 0 });
    }
  } catch (err: any) {
    // Never fail silently — surface the reason so the testing screen can show it.
    res.status(500).json({ ok: false, error: "Preview check failed.", detail: String(err?.message ?? err) });
  }
}
