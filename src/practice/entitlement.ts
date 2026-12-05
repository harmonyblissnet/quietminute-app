// The single rule for when a remembered unlock is given up.
//
// A stored unlock is revoked ONLY when the server definitively says the proof is
// no longer valid — HTTP 401 (an invalid, refunded, disputed, chargebacked or
// revoked license, or a rotated member code). Every other outcome preserves
// access: a temporary verification failure (503, 5xx, 429) keeps the customer in,
// and a genuine offline/network error never reaches here at all (the caller's
// try/catch keeps access without asking). This is what stops a Gumroad outage, a
// rate limit, or being offline from logging out a paying customer.
export function shouldRevoke(httpStatus: number): boolean {
  return httpStatus === 401;
}
