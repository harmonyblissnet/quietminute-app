import { useEffect, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { useT } from "../i18n/LanguageContext";
import { sounds } from "../practice/data";

// Discreet, translated PWA status:
//  • "a new version is ready → refresh" — a NEW service worker waits (never
//    auto-reloads), so an active breathing session or unsaved reflection is never
//    interrupted; the user refreshes when ready.
//  • "ready to use offline" — shown ONCE, and only after the app shell is cached
//    AND all four ambient tracks have been fetched into the audio cache (so the
//    offline promise isn't claimed before it's true).
// Nothing here touches /api, license keys, reflections or check-ins.

const ANNOUNCED_KEY = "tqm_offline_announced";
const audioUrls = sounds.map((s) => s.file).filter((f): f is string => !!f);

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
        if (!("serviceWorker" in navigator)) return;
        await navigator.serviceWorker.ready; // active SW ⇒ app shell precached
        // Respect data-saver: don't pull ~7.8 MB of audio on a metered connection.
        const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        if (conn?.saveData) return;
        // Warm the ambient audio: full GETs so the SW caches a 200 that iOS Range
        // requests can be served from later, fully offline.
        const oks = await Promise.all(
          audioUrls.map((u) => fetch(u).then((r) => r.ok).catch(() => false)),
        );
        if (cancelled || !oks.every(Boolean)) return;
        let announced = false;
        try { announced = localStorage.getItem(ANNOUNCED_KEY) === "1"; } catch { /* ignore */ }
        if (announced) return; // celebrate once
        try { localStorage.setItem(ANNOUNCED_KEY, "1"); } catch { /* ignore */ }
        setShowReady(true);
        window.setTimeout(() => { if (!cancelled) setShowReady(false); }, 6000);
      } catch {
        // offline / unsupported — stay silent, the app still works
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
