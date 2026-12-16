import { useState } from "react";
import { GUMROAD_URL } from "./data";
import { useT, T } from "../i18n/LanguageContext";
import { saveAccess } from "./accessStorage";

const items = ["prompt", "breathing", "release", "calendar"] as const;

// Public Gumroad product URL for the "Buy once" button (safe in the browser).
// Falls back to the committed default so the button works with no env config.
const gumroadUrl =
  (import.meta.env.VITE_GUMROAD_PRODUCT_URL as string | undefined) || GUMROAD_URL;

type Mode = "license" | "code" | null;
type Status = "idle" | "checking" | "error";

// The unlock screen for The Daily Practice. Two quiet doorways, no account:
//   1) Buy once via Gumroad → unlock with the buyer's license key (verified
//      server-side at /api/gumroad-verify).
//   2) A Substack member access code (checked server-side at /api/access-code).
// A successful check calls onUnlocked(); the device then remembers it.
export function WhatsInside({ onBack, onUnlocked }: { onBack: () => void; onUnlocked: () => void }) {
  const { t } = useT();
  const [mode, setMode] = useState<Mode>(null);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  function open(next: Mode) {
    setMode(next);
    setValue("");
    setStatus("idle");
    setError(null);
  }

  async function submit() {
    const v = value.trim();
    if (!v || status === "checking") return;
    setStatus("checking");
    setError(null);

    const endpoint = mode === "license" ? "/api/gumroad-verify" : "/api/access-code";
    const body = mode === "license" ? { licenseKey: v } : { code: v };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        saveAccess(
          mode === "license"
            ? { method: "gumroad", key: v, at: new Date().toISOString() }
            : { method: "substack", code: v, at: new Date().toISOString() },
        );
        onUnlocked();
        return;
      }
      const failKey = mode === "license" ? "wi.keyError" : "wi.codeError";
      setError(res.status === 401 ? t(failKey) : t("wi.netError"));
      setStatus("error");
    } catch {
      setError(t("wi.netError"));
      setStatus("error");
    }
  }

  return (
    <div className="practice">
      <button className="btn-back practice-back" onClick={onBack}>{t("common.backFree")}</button>

      <span className="practice-mark">✦</span>
      <p className="wi-intro"><T k="wi.intro" /></p>
      <p className="wi-body"><T k="wi.body" /></p>

      <div className="practice-rule" />
      <p className="practice-eyebrow">{t("wi.inside")}</p>

      <div className="wi-list">
        {items.map((id) => (
          <div className="wi-item" key={id}>
            <span className="wi-ic">✦</span>
            <div>
              <p className="wi-item-title">{t(`wi.item.${id}.title`)}</p>
              <p className="wi-item-sub">{t(`wi.item.${id}.sub`)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="practice-rule" />
      <p className="wi-forever">{t("wi.forever")}</p>
      <div className="wi-price-block">
        <p className="wi-price">{t("wi.price")}</p>
        <p className="wi-tax">{t("wi.tax")}</p>
      </div>

      {/* Option 1 — buy once via Gumroad, then reveal the license-key field. */}
      <a
        className="btn-primary"
        href={gumroadUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => open("license")}
      >
        {t("wi.buy")}
      </a>

      {/* Two doorways: paste a purchased key, or enter a member code. */}
      <div className="unlock-links">
        <button className="btn-link" onClick={() => open(mode === "license" ? null : "license")}>
          {t("wi.haveKey")}
        </button>
        <span aria-hidden="true" className="unlock-dot">·</span>
        <button className="btn-link" onClick={() => open(mode === "code" ? null : "code")}>
          {t("wi.member")}
        </button>
      </div>

      {mode && (
        <div className="unlock-box">
          <input
            className="modal-input"
            type="text"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder={t(mode === "license" ? "wi.keyPlaceholder" : "wi.codePlaceholder")}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") void submit();
            }}
          />
          {mode === "license" && <p className="wi-note">{t("wi.keyHelp")}</p>}
          <button
            className="btn-primary"
            onClick={() => void submit()}
            disabled={status === "checking" || !value.trim()}
          >
            {status === "checking" ? t("wi.checking") : t("wi.unlockBtn")}
          </button>
          {status === "error" && error && <p className="modal-error">{error}</p>}
        </div>
      )}

      <p className="wi-free">{t("wi.free")}</p>
    </div>
  );
}
