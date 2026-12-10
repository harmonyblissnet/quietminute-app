// Guards the five-language privacy statement: every translation must mirror the
// authoritative English block-for-block, keep the markdown-lite well-formed, and
// preserve the required links and untranslated brand names. The renderer
// (src/PrivacyStatement.tsx) relies on this parity.
//
// These files only `import type` from ./types, so Node's type stripping runs
// them with no runtime imports (same pattern as tests/pwa.test.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { en } from "../src/privacy/content.en.ts";
import { nl } from "../src/privacy/content.nl.ts";
import { de } from "../src/privacy/content.de.ts";
import { fr } from "../src/privacy/content.fr.ts";
import { es } from "../src/privacy/content.es.ts";
import type { PrivacyDoc } from "../src/privacy/types.ts";

const DOCS: Record<string, PrivacyDoc> = { en, nl, de, fr, es };
const LANGS = Object.keys(DOCS);

const kinds = (doc: PrivacyDoc) => doc.blocks.map((b) => ("h" in b ? "h" : "p")).join(",");
const text = (doc: PrivacyDoc) => doc.blocks.map((b) => ("h" in b ? b.h : b.p)).join("\n");

test("English is the expected shape (47 blocks)", () => {
  assert.equal(en.blocks.length, 47);
});

test("every language mirrors the English block structure one-for-one", () => {
  const ref = kinds(en);
  for (const l of LANGS) {
    assert.equal(kinds(DOCS[l]), ref, `${l} block structure must match en`);
  }
});

test("every language has a non-empty title, back label and updated date", () => {
  for (const l of LANGS) {
    for (const field of ["title", "back", "updated"] as const) {
      assert.ok(DOCS[l][field].trim().length > 0, `${l}.${field} must be set`);
    }
  }
});

test("the required links appear verbatim in every language", () => {
  const urls = [
    "mailto:hello@naomietnel.com",
    "https://gumroad.com/privacy",
    "https://gumroad.com/dpa",
    "https://vercel.com/legal/privacy-policy",
    "/fonts/OFL.txt",
    "https://autoriteitpersoonsgegevens.nl",
  ];
  for (const l of LANGS) {
    const body = text(DOCS[l]);
    for (const url of urls) {
      assert.ok(body.includes(`](${url})`), `${l} must link ${url}`);
    }
  }
});

test("markdown-lite markers are balanced (no raw ** or [ ]( would leak)", () => {
  for (const l of LANGS) {
    for (const b of DOCS[l].blocks) {
      const s = "h" in b ? b.h : b.p;
      assert.equal((s.match(/\*/g) || []).length % 2, 0, `${l}: unbalanced * in "${s.slice(0, 48)}"`);
      assert.equal(
        (s.match(/\[/g) || []).length,
        (s.match(/\]\(/g) || []).length,
        `${l}: malformed link in "${s.slice(0, 48)}"`,
      );
    }
  }
});

test("brand names are left untranslated in every language", () => {
  const brands = [
    "The Quiet Minute",
    "The Daily Practice",
    "Gumroad",
    "Vercel",
    "Substack",
    "KvK 42083997",
  ];
  for (const l of LANGS) {
    const body = text(DOCS[l]);
    for (const brand of brands) {
      assert.ok(body.includes(brand), `${l} must keep "${brand}" untranslated`);
    }
  }
});
