import { test } from "node:test";
import assert from "node:assert/strict";
import { pwaManifest, pwaWorkbox, pwaOptions } from "../pwa.config.ts";

test("manifest has the required installable fields", () => {
  assert.equal(pwaManifest.name, "The Quiet Minute");
  assert.equal(pwaManifest.short_name, "Quiet Minute");
  assert.equal(pwaManifest.display, "standalone");
  assert.equal(pwaManifest.start_url, "/");
  assert.match(pwaManifest.background_color, /^#[0-9a-fA-F]{6}$/);
  assert.match(pwaManifest.theme_color, /^#[0-9a-fA-F]{6}$/);
});

test("manifest provides any + maskable icons at 192 and 512", () => {
  const keys = pwaManifest.icons.map((i) => `${i.sizes}:${i.purpose}`);
  for (const k of ["192x192:any", "512x512:any", "192x192:maskable", "512x512:maskable"]) {
    assert.ok(keys.includes(k), `missing icon ${k}`);
  }
  assert.ok(pwaManifest.icons.every((i) => i.type === "image/png" && i.src.startsWith("/icons/")));
});

test("the service worker NEVER handles /api (no caching of verification)", () => {
  assert.ok(
    pwaWorkbox.navigateFallbackDenylist.some((re) => re.test("/api/gumroad-verify")),
    "navigateFallback must deny /api",
  );
  for (const rc of pwaWorkbox.runtimeCaching) {
    assert.ok(!rc.urlPattern.test("/api/gumroad-verify"), "a runtime rule matches /api");
    assert.ok(!rc.urlPattern.test("/api/access-code"), "a runtime rule matches /api");
  }
});

test("ambient audio is runtime-cached with Range support, not precached", () => {
  const audio = pwaWorkbox.runtimeCaching.find((rc) => rc.urlPattern.test("/audio/rain.mp3"));
  assert.ok(audio, "no audio runtime rule");
  assert.equal(audio.handler, "CacheFirst");
  assert.equal(audio.options.rangeRequests, true);
  assert.ok(!pwaWorkbox.globPatterns.join(",").includes("mp3"), "mp3 must not be precached");
});

test("fonts are self-hosted: woff2 precached, no Google Fonts runtime rule", () => {
  assert.ok(pwaWorkbox.globPatterns.join(",").includes("woff2"), "woff2 must be precached");
  for (const rc of pwaWorkbox.runtimeCaching) {
    assert.ok(!rc.urlPattern.test("https://fonts.gstatic.com/s/x.woff2"), "no gstatic runtime rule");
    assert.ok(!rc.urlPattern.test("https://fonts.googleapis.com/css2?x"), "no googleapis runtime rule");
  }
});

test("updates wait (no skipWaiting) so active sessions aren't interrupted", () => {
  assert.equal(pwaWorkbox.skipWaiting, false);
  assert.equal(pwaWorkbox.clientsClaim, true);
  assert.equal(pwaOptions.registerType, "prompt");
  assert.equal(pwaOptions.injectRegister, false);
});

test("the app shell is precached (js/css/html)", () => {
  const g = pwaWorkbox.globPatterns.join(",");
  for (const ext of ["js", "css", "html"]) {
    assert.ok(g.includes(ext), `shell glob missing ${ext}`);
  }
});
