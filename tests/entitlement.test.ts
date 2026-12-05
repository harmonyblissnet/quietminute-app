import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldRevoke } from "../src/practice/entitlement.ts";

// The client (useUnlock) revokes a remembered unlock ONLY on a definitive 401.
test("revoke on a definitive 401", () => {
  assert.equal(shouldRevoke(401), true);
});

test("temporary failures and offline never revoke (access preserved)", () => {
  // 503 = our temporary verdict; 5xx/429 = upstream outages; 200 = still valid;
  // 0 = the sentinel for 'no HTTP status' (a thrown/offline fetch), which in
  // useUnlock is handled by the catch block and never reaches shouldRevoke.
  for (const status of [0, 200, 204, 400, 403, 429, 500, 502, 503, 504]) {
    assert.equal(shouldRevoke(status), false, `status ${status} must not revoke`);
  }
});
