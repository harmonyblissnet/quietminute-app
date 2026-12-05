import { useEffect, useState } from "react";
import { getAccess, clearAccess } from "./accessStorage";

// Device-remembered unlock for The Daily Practice. We trust a stored record
// immediately — so the practice opens instantly and keeps working offline — and
// then, when online, re-validate it in the background:
//   • a Gumroad license key is re-checked against Gumroad, so a later refund or a
//     revoked license ends access;
//   • a Substack member code is re-checked against the server, so a rotated or
//     ended code ends access.
// We revoke ONLY on an explicit 401 (no longer valid). A network error, an
// offline device, or a "not configured" response keeps the last known-good
// access — the practice never locks out an offline member. Only the license key
// or code is sent; never any reflection, check-in or calendar data.
//
// Extension point: when subscription-style access arrives (e.g. a monthly
// Substack membership), add its method here with its own revalidation cadence.
export function useUnlock() {
  const [unlocked, setUnlocked] = useState<boolean>(() => getAccess() !== null);

  useEffect(() => {
    const rec = getAccess();
    if (!rec) {
      setUnlocked(false);
      return;
    }
    setUnlocked(true);

    const endpoint = rec.method === "gumroad" ? "/api/gumroad-verify" : "/api/access-code";
    const body = rec.method === "gumroad" ? { licenseKey: rec.key } : { code: rec.code };

    let active = true;
    (async () => {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!active) return;
        // 401 = no longer valid (refunded / revoked / rotated) → ask again.
        // Anything else (200, 503 not configured, 5xx, offline) keeps access.
        if (res.status === 401) {
          clearAccess();
          setUnlocked(false);
        }
      } catch {
        // Offline / unreachable → keep the last known-good access.
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { unlocked, setUnlocked };
}
