import { useState } from "react";
import { useT, T } from "../i18n/LanguageContext";

// A short, quiet "add to home screen" hint in the footer. Collapsed by default
// so it never clutters; expands to two one-line steps (iOS / Android).
export function AddToHomeScreen() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className="a2hs">
      <button
        className="a2hs-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {t("a2hs.label")}
      </button>
      {open && (
        <p className="a2hs-steps">
          <T k="a2hs.steps" />
        </p>
      )}
    </div>
  );
}
