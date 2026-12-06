// Vercel serverless function — verifies a Gumroad license key for the one-time
// purchase of The Daily Practice, using Gumroad's License API. The product id
// lives server-side; nothing secret reaches the browser.
//
// The product id is committed as a default below (it is not a secret), so this
// works with no configuration. To override it, set GUMROAD_PRODUCT_ID in Vercel
// → Settings → Environment Variables (NOT prefixed VITE_).
//
// Responses are deliberate: 200 = valid, 401 = DEFINITIVELY invalid/refunded/
// disputed/chargebacked (the client may revoke), 503 = temporary verification
// failure (Gumroad outage, rate limit, timeout, network, malformed body) — the
// client keeps existing access on anything that is not a 401. See api/_gumroad.ts.

import { verifyLicense, verdictToHttp } from "./_gumroad.mjs";
import { readJsonBody } from "./_body.mjs";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  // Not a secret; the live product id is the default, overridable via env.
  const productId = process.env.GUMROAD_PRODUCT_ID || "H9wVH-lMpLTCRaBtjh5BFQ==";

  const body = await readJsonBody(req);
  const licenseKey = String(body.licenseKey ?? "").trim();
  if (!licenseKey) {
    res.status(400).json({ ok: false, error: "Please enter your license key." });
    return;
  }

  const verdict = await verifyLicense(licenseKey, productId);
  const status = verdictToHttp(verdict);

  if (status === 200) {
    res.status(200).json({ ok: true });
  } else if (status === 401) {
    res.status(401).json({ ok: false, error: "That license key wasn't found, or the purchase was refunded." });
  } else {
    // Temporary — do NOT let the client revoke; ask it to try again later.
    res.status(503).json({ ok: false, error: "Couldn't verify right now. Please try again in a moment." });
  }
}
