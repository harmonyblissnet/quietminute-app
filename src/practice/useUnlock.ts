import { useEffect, useState } from "react";
import { getAccess, clearAccess } from "./accessStorage";
import { shouldRevoke } from "./entitlement";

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

    let endpoint: string;
    let body: Record<string, string>;
    if (rec.method === "gumroad") {
      endpoint = "/api/gumroad-verify";
      body = { licenseKey: rec.key };
    } else if (rec.method === "preview") {
      endpoint = "/api/preview-access";
      body = { code: rec.code };
    } else {
      endpoint = "/api/access-code";
      body = { code: rec.code };
    }

    let active = true;
    (async () => {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!active) return;
        // Revoke ONLY on a definitive 401 (invalid / refunded / revoked / rotated).
        // A temporary failure (503, 5xx, rate limit) keeps access; an offline
        // fetch throws and is handled by the catch below, also keeping access.
        if (shouldRevoke(res.status)) {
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
