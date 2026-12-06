import { test } from "node:test";
import assert from "node:assert/strict";
import { readJsonBody } from "../api/_body.mjs";

test("already-parsed object body is returned as-is", async () => {
  assert.deepEqual(await readJsonBody({ body: { code: "x" } }), { code: "x" });
});

test("string body is JSON-parsed", async () => {
  assert.deepEqual(await readJsonBody({ body: '{"code":"x"}' }), { code: "x" });
});

test("Buffer body is JSON-parsed", async () => {
  assert.deepEqual(await readJsonBody({ body: Buffer.from('{"code":"b"}') }), { code: "b" });
});

test("empty / malformed string body → {}", async () => {
  assert.deepEqual(await readJsonBody({ body: "" }), {});
  assert.deepEqual(await readJsonBody({ body: "not json" }), {});
});

test("raw stream body (req.body unset) is read and parsed", async () => {
  const req = {
    body: undefined,
    async *[Symbol.asyncIterator]() {
      yield Buffer.from('{"code":"y"}');
    },
  };
  assert.deepEqual(await readJsonBody(req), { code: "y" });
});

test("empty stream → {}", async () => {
  const req = {
    body: undefined,
    async *[Symbol.asyncIterator]() {
      /* no chunks */
    },
  };
  assert.deepEqual(await readJsonBody(req), {});
});
