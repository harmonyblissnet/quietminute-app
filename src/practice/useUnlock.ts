import { useEffect, useState } from "react";
import { getAccess, clearAccess } from "./accessStorage";

// Device-remembered unlock for The Daily Practice. We trust a stored record
// immediately — so the practice opens instantly and keeps working offline — and
// then, for a Substack member code, re-check it against the server in the
// background. We revoke ONLY when the server explicitly says the code no longer
// matches (i.e. it was rotated): a network hiccup or an offline device keeps the
// member in. A one-time Gumroad purchase never expires, so it is not re-checked.
export function useUnlock() {
  const [unlocked, setUnlocked] = useState<boolean>(() => getAccess() !== null);

  useEffect(() => {
    const rec = getAccess();
    if (!rec) {
      setUnlocked(false);
      return;
    }
    setUnlocked(true);
    if (rec.method !== "substack") return;

    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/access-code", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: rec.code }),
        });
        if (!active) return;
        // 401 = the code was rotated / is no longer valid → ask again.
        // Anything else (200 ok, 503 not configured, 5xx, offline) keeps access.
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
