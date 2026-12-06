import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluatePreview } from "../api/_preview.mjs";

test("production is ALWAYS blocked, even with the correct code", () => {
  assert.equal(evaluatePreview("production", "quiet-preview", "quiet-preview"), "blocked");
});

test("preview deployment + correct code → ok (trimmed, case-insensitive)", () => {
  assert.equal(evaluatePreview("preview", "quiet-preview", "quiet-preview"), "ok");
  assert.equal(evaluatePreview("preview", "  Quiet-Preview ", "quiet-preview"), "ok");
});

test("development and local (undefined env) + correct code → ok", () => {
  assert.equal(evaluatePreview("development", "quiet-preview", "quiet-preview"), "ok");
  assert.equal(evaluatePreview(undefined, "quiet-preview", "quiet-preview"), "ok");
});

test("wrong or empty code in a non-prod env → denied", () => {
  assert.equal(evaluatePreview("preview", "nope", "quiet-preview"), "denied");
  assert.equal(evaluatePreview("preview", "", "quiet-preview"), "denied");
});

test("an empty expected secret never grants", () => {
  assert.equal(evaluatePreview("preview", "", ""), "denied");
  assert.equal(evaluatePreview("preview", "anything", ""), "denied");
});
