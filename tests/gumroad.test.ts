import { test } from "node:test";
import assert from "node:assert/strict";
import { classify, verifyLicense, verdictToHttp } from "../api/_gumroad.mjs";

// A fake fetch returning a chosen HTTP status + JSON body, matching the shape
// verifyLicense expects. `ok` defaults to the 2xx rule unless overridden.
function fakeFetch(status: number, body: unknown, ok = status >= 200 && status < 300) {
  return async () => ({ ok, status, json: async () => body });
}

// ── valid ───────────────────────────────────────────────────────────────────
test("valid license → valid / 200", async () => {
  const f = fakeFetch(200, { success: true, uses: 1, purchase: { refunded: false } });
  assert.equal(await verifyLicense("KEY", "PID", f as never), "valid");
  assert.equal(verdictToHttp("valid"), 200);
});

// ── definitively invalid (→ 401, access may be revoked) ──────────────────────
test("unknown/invalid license (404 success:false) → invalid / 401", async () => {
  const f = fakeFetch(404, { success: false, message: "That license does not exist." }, false);
  assert.equal(await verifyLicense("KEY", "PID", f as never), "invalid");
  assert.equal(verdictToHttp("invalid"), 401);
});

test("refunded purchase → invalid", async () => {
  const f = fakeFetch(200, { success: true, purchase: { refunded: true } });
  assert.equal(await verifyLicense("KEY", "PID", f as never), "invalid");
});

test("disputed purchase → invalid", async () => {
  const f = fakeFetch(200, { success: true, purchase: { disputed: true } });
  assert.equal(await verifyLicense("KEY", "PID", f as never), "invalid");
});

test("chargebacked purchase → invalid", async () => {
  const f = fakeFetch(200, { success: true, purchase: { chargebacked: true } });
  assert.equal(await verifyLicense("KEY", "PID", f as never), "invalid");
});

// ── temporary failures (must NOT be 401; access preserved) ────────────────────
test("Gumroad 500 outage → temporary / 503 (never 401)", async () => {
  const v = await verifyLicense("KEY", "PID", fakeFetch(500, { error: "oops" }, false) as never);
  assert.equal(v, "temporary");
  assert.notEqual(verdictToHttp(v), 401);
  assert.equal(verdictToHttp(v), 503);
});

test("Gumroad 503 outage → temporary", async () => {
  assert.equal(await verifyLicense("KEY", "PID", fakeFetch(503, {}, false) as never), "temporary");
});

test("rate limit 429 → temporary", async () => {
  assert.equal(await verifyLicense("KEY", "PID", fakeFetch(429, { error: "slow down" }, false) as never), "temporary");
});

test("malformed / unreadable JSON body → temporary", async () => {
  const f = async () => ({
    ok: true,
    status: 200,
    json: async () => {
      throw new SyntaxError("Unexpected token < in JSON");
    },
  });
  assert.equal(await verifyLicense("KEY", "PID", f as never), "temporary");
});

test("unexpected 200 shape (no success field) → temporary", async () => {
  assert.equal(await verifyLicense("KEY", "PID", fakeFetch(200, { hello: "world" }) as never), "temporary");
});

test("network error (fetch throws) → temporary", async () => {
  const f = async () => {
    throw new TypeError("Failed to fetch");
  };
  assert.equal(await verifyLicense("KEY", "PID", f as never), "temporary");
});

test("timeout (abort fires) → temporary", async () => {
  // A fetch that never resolves until its abort signal fires — the real timeout path.
  const hanging = (_url: string, init?: Record<string, unknown>) =>
    new Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>((_resolve, reject) => {
      const signal = init?.signal as AbortSignal | undefined;
      if (signal) signal.addEventListener("abort", () => reject(new Error("aborted")));
    });
  const v = await verifyLicense("KEY", "PID", hanging as never, { timeoutMs: 10 });
  assert.equal(v, "temporary");
});

// ── classify guards ──────────────────────────────────────────────────────────
test("classify: a 5xx carrying success:false is STILL temporary (not invalid)", () => {
  assert.equal(classify(false, 500, { success: false }), "temporary");
  assert.equal(classify(false, 502, { success: false, message: "bad gateway" }), "temporary");
});

test("classify: null / non-object body → temporary", () => {
  assert.equal(classify(true, 200, null), "temporary");
  assert.equal(classify(true, 200, "not json"), "temporary");
});

test("verdictToHttp maps 401 ONLY to invalid", () => {
  assert.equal(verdictToHttp("valid"), 200);
  assert.equal(verdictToHttp("invalid"), 401);
  assert.equal(verdictToHttp("temporary"), 503);
});
