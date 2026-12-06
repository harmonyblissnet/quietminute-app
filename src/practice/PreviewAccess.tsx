import { useState } from "react";
import { saveAccess } from "./accessStorage";

// A preview-only unlock for manual testing, reached via the #preview hash route
// (not linked anywhere in the normal UI). The server (api/preview-access.ts)
// grants ONLY on non-production Vercel deployments, so this can never unlock the
// real production app — even with the code. Deliberately English-only and plain:
// it is a testing tool, not part of the product.
export function PreviewAccess({
  onUnlocked,
  onBack,
}: {
  onUnlocked: () => void;
  onBack: () => void;
}) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "checking" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    const v = code.trim();
    if (!v || status === "checking") return;
    setStatus("checking");
    setError(null);
    try {
      const res = await fetch("/api/preview-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: v }),
      });
      if (res.ok) {
        saveAccess({ method: "preview", code: v, at: new Date().toISOString() });
        onUnlocked();
        return;
      }
      const data = (await res.json().catch(() => null)) as
        | { error?: string; env?: string; gotCode?: boolean; detail?: string }
        | null;
      const bits = [`(${res.status})`, data?.error ?? "That didn't work."];
      if (data?.env) bits.push(`· env: ${data.env}`);
      if (typeof data?.gotCode === "boolean") bits.push(`· code received: ${data.gotCode}`);
      if (data?.detail) bits.push(`· ${data.detail}`);
      setError(bits.join(" "));
      setStatus("error");
    } catch {
      setError("Couldn't reach the server (network or blocked request). Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="practice">
      <button className="btn-back practice-back" onClick={onBack}>← back</button>
      <span className="practice-mark">✦</span>
      <p className="practice-eyebrow">Preview access</p>
      <p className="wi-body">
        For testing The Daily Practice on a preview build. This never unlocks the
        live site.
      </p>
      <div className="unlock-box">
        <input
          className="modal-input"
          type="text"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="preview code"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") void submit();
          }}
        />
        <button
          className="btn-primary"
          onClick={() => void submit()}
          disabled={status === "checking" || !code.trim()}
        >
          {status === "checking" ? "checking…" : "unlock preview"}
        </button>
        {status === "error" && error && <p className="modal-error">{error}</p>}
      </div>
    </div>
  );
}
