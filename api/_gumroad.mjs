// Gumroad license-verification logic. Plain-JS .mjs so ESM resolution is identical
// in Node, the tests, and on Vercel (see _body.mjs for why).
//
// A license is "invalid" (→ 401, revoke) ONLY on definitive evidence. Anything we
// cannot confirm — a Gumroad 5xx, a rate limit, a timeout, a network error, or a
// malformed body — is "temporary" and must never revoke a paying customer.

export function classify(ok, status, data) {
  if (status >= 500 || status === 429) return "temporary";

  const body = data && typeof data === "object" ? data : null;
  if (!body || typeof body.success !== "boolean") return "temporary";

  if (body.success === true) {
    const purchase = body.purchase && typeof body.purchase === "object" ? body.purchase : null;
    if (!purchase) return "temporary";
    if (purchase.refunded === true || purchase.chargebacked === true || purchase.disputed === true) {
      return "invalid";
    }
    return "valid";
  }

  return "invalid";
}

export function verdictToHttp(v) {
  if (v === "valid") return 200;
  if (v === "invalid") return 401;
  return 503; // temporary
}

export async function verifyLicense(licenseKey, productId, fetchImpl, opts) {
  const doFetch = fetchImpl ?? globalThis.fetch;
  const timeoutMs = (opts && opts.timeoutMs) || 8000;

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const r = await doFetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: new URLSearchParams({
        product_id: productId,
        license_key: licenseKey,
        increment_uses_count: "false",
      }),
      signal: controller ? controller.signal : undefined,
    });

    let data = null;
    try { data = await r.json(); } catch { return "temporary"; }
    return classify(r.ok, r.status, data);
  } catch {
    return "temporary";
  } finally {
    if (timer) clearTimeout(timer);
  }
}
