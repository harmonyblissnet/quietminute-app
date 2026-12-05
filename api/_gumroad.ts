// Shared Gumroad license-verification logic. The leading underscore keeps Vercel
// from exposing this as its own serverless route; it is imported by
// api/gumroad-verify.ts and exercised directly by the tests (tests/gumroad.test.ts).
//
// The whole point of this module: a license is treated as "invalid" (→ revoke
// access) ONLY on definitive evidence. Anything we cannot confirm — a Gumroad
// outage (5xx), a rate limit (429), a timeout, a network error, or a malformed
// body — is "temporary" and must never revoke a paying customer's access.

export type Verdict = "valid" | "invalid" | "temporary";

// Map a Gumroad License API response to a verdict. Pure and side-effect free.
export function classify(ok: boolean, status: number, data: unknown): Verdict {
  // Server errors and rate limits are never a definitive answer.
  if (status >= 500 || status === 429) return "temporary";

  const body = data && typeof data === "object" ? (data as Record<string, unknown>) : null;
  if (!body || typeof body.success !== "boolean") {
    // Missing / malformed / unexpected payload — we can't confirm anything.
    return "temporary";
  }

  if (body.success === true) {
    const purchase =
      body.purchase && typeof body.purchase === "object"
        ? (body.purchase as Record<string, unknown>)
        : null;
    if (!purchase) return "temporary"; // success with no purchase object is unexpected
    if (purchase.refunded === true || purchase.chargebacked === true || purchase.disputed === true) {
      return "invalid"; // definitively refunded / disputed / charged back
    }
    return "valid";
  }

  // success === false is Gumroad authoritatively saying this license is not valid
  // for this product (unknown, deleted, or disabled key). Definitive.
  return "invalid";
}

// The only place the 401-vs-keep-access decision is encoded: 401 ONLY for invalid.
export function verdictToHttp(v: Verdict): number {
  if (v === "valid") return 200;
  if (v === "invalid") return 401;
  return 503; // temporary
}

type FetchLike = (
  input: string,
  init?: Record<string, unknown>,
) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>;

// Verify a license key against Gumroad. Any network error, timeout, or unreadable
// body resolves to "temporary" — never "invalid". `fetchImpl` is injectable so the
// tests can simulate outages without real network access.
export async function verifyLicense(
  licenseKey: string,
  productId: string,
  fetchImpl?: FetchLike,
  opts?: { timeoutMs?: number },
): Promise<Verdict> {
  const doFetch = fetchImpl ?? (globalThis.fetch as unknown as FetchLike);
  const timeoutMs = opts?.timeoutMs ?? 8000;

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
        // Don't inflate the activation count on every check.
        increment_uses_count: "false",
      }),
      signal: controller ? controller.signal : undefined,
    });

    let data: unknown = null;
    try {
      data = await r.json();
    } catch {
      return "temporary"; // unreadable / malformed body
    }
    return classify(r.ok, r.status, data);
  } catch {
    // Network error, DNS failure, or the timeout abort firing → temporary.
    return "temporary";
  } finally {
    if (timer) clearTimeout(timer);
  }
}
