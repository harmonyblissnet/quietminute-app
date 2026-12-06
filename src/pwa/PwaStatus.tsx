import { useEffect, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { useT } from "../i18n/LanguageContext";
import { sounds } from "../practice/data";

// Discreet, translated PWA status. See CLAUDE.md "PWA & offline".
//
//  • "a new version is ready → refresh" — a NEW service worker WAITS (skipWaiting
//    is off), so an active breathing session or unsaved reflection is never
//    interrupted. Dismiss is session-only React state: the hook re-detects a
//    waiting worker on the next load, so reminders are never permanently silenced.
//
//  • "ready to use offline" — shown ONLY when the SW actually CONTROLS this page
//    AND all four ambient tracks exist in the Cache Storage as COMPLETE 200
//    responses. A bare successful fetch is not enough, and a partial 206 never
//    counts. It is shown on the transition to ready (returning, already-cached
//    users aren't re-nagged) and re-evaluated every load, so a service-worker
//    update or a cache eviction can never leave a stale "ready" claim — and a
//    missing/partial file is repaired before anything is announced.
//
// Nothing here touches /api, license keys, reflections or check-ins.

const audioUrls = sounds.map((s) => s.file).filter((f): f is string => !!f);

const abs = (path: string) => new URL(path, window.location.origin).href;
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Cheap, header-only check: a usable cached file is a 200 (not a 206 partial) with
// a positive Content-Length. Avoids reading megabytes on every load.
async function cachedComplete(url: string): Promise<boolean> {
  const r = await caches.match(url);
  return (
    !!r &&
    r.status === 200 &&
    !r.headers.get("content-range") &&
    Number(r.headers.get("content-length") || 0) > 0
  );
}

// Full verification (used only right after a fresh download): the stored body
// length must match Content-Length, catching a truncated / incomplete download.
async function cachedVerified(url: string): Promise<boolean> {
  const r = await caches.match(url);
  if (!r || r.status !== 200 || r.headers.get("content-range")) return false;
  try {
    const len = Number(r.headers.get("content-length") || 0);
    const size = (await r.blob()).size;
    return len > 0 ? size === len : size > 1024;
  } catch {
    return false;
  }
}

async function dropFromAllCaches(url: string): Promise<void> {
  try {
    for (const name of await caches.keys()) {
      try { await (await caches.open(name)).delete(url); } catch { /* ignore */ }
    }
  } catch { /* ignore */ }
}

// Are all four tracks present as complete cached responses? With warm=true, fetch
// (and repair a partial/incomplete entry) so the cache is populated/healed.
async function audioFullyCached(warm: boolean): Promise<boolean> {
  for (const path of audioUrls) {
    const url = abs(path);
    if (await cachedComplete(url)) continue;
    if (!warm) return false;
    await dropFromAllCaches(url); // remove any partial/incomplete copy first
    try { await fetch(url); } catch { return false; } // SW CacheFirst stores a full 200
    // Workbox writes the cache asynchronously after the response resolves — poll
    // until the complete entry is actually present (confirmed, not just fetched).
    let present = false;
    for (let i = 0; i < 25 && !present; i++) {
      if (await cachedComplete(url)) present = true;
      else await delay(200);
    }
    if (!present || !(await cachedVerified(url))) return false;
  }
  return true;
}

function waitForController(ms: number): Promise<boolean> {
  if (navigator.serviceWorker.controller) return Promise.resolve(true);
  return new Promise((resolve) => {
    const done = (v: boolean) => {
      clearTimeout(timer);
      navigator.serviceWorker.removeEventListener("controllerchange", onChange);
      resolve(v);
    };
    const onChange = () => { if (navigator.serviceWorker.controller) done(true); };
    const timer = setTimeout(() => done(!!navigator.serviceWorker.controller), ms);
    navigator.serviceWorker.addEventListener("controllerchange", onChange);
  });
}

export function PwaStatus() {
  const { t } = useT();
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const [showReady, setShowReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        if (!("serviceWorker" in navigator) || !("caches" in window)) return;
        await navigator.serviceWorker.ready;
        if (cancelled) return;
        // Offline-readiness is only true if the SW controls THIS page.
        if (!(await waitForController(8000)) || cancelled) return;
        // Already fully offline-capable at load → not news; stay quiet.
        if (await audioFullyCached(false)) return;
        if (cancelled) return;
        // Respect data-saver: don't pull ~7.8 MB on a metered connection.
        const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        if (conn?.saveData) return;
        // Warm + verify complete cached responses before claiming readiness.
        if (!(await audioFullyCached(true)) || cancelled) return;
        setShowReady(true);
        window.setTimeout(() => { if (!cancelled) setShowReady(false); }, 6000);
      } catch {
        // offline / unsupported — the app still works; stay silent
      }
    };
    const id = window.setTimeout(run, 1500);
    return () => { cancelled = true; clearTimeout(id); };
  }, []);

  if (needRefresh) {
    return (
      <div className="pwa-toast" role="status">
        <span className="pwa-toast-text">{t("pwa.update")}</span>
        <button className="pwa-toast-action" onClick={() => void updateServiceWorker(true)}>
          {t("pwa.updateAction")}
        </button>
        <button className="pwa-toast-close" onClick={() => setNeedRefresh(false)} aria-label="dismiss">×</button>
      </div>
    );
  }
  if (showReady) {
    return (
      <div className="pwa-toast" role="status">
        <span className="pwa-toast-text">{t("pwa.offlineReady")}</span>
        <button className="pwa-toast-close" onClick={() => setShowReady(false)} aria-label="dismiss">×</button>
      </div>
    );
  }
  return null;
}
