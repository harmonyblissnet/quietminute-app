import { useState } from "react";
import { useT } from "../i18n/LanguageContext";

// A discreet, collapsible sound-credits panel shown with the ambient-sound picker.
// Attribution text (names, titles, sources, licenses) is left in its original form
// on purpose — it's the licence record, not UI copy — so it is not translated.
// The rain recording is CC BY 4.0, which requires author, source, licence and an
// indication of changes; all are preserved below.
export function SoundCredits() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className="sound-credits">
      <button
        className="sound-credits-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {t("bs.credits")}
      </button>
      {open && (
        <div className="sound-credits-body">
          <p>
            Singing Bowl, long without reverb — hollandm ·{" "}
            <a href="https://freesound.org/s/573805/" target="_blank" rel="noreferrer">freesound</a> ·{" "}
            <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0 1.0</a>
          </p>
          <p>
            Shakuhachi flute play — gonzooka ·{" "}
            <a href="https://freesound.org/s/486487/" target="_blank" rel="noreferrer">freesound</a> ·{" "}
            <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0 1.0</a>
          </p>
          <p>
            Calm ocean waves — SamsterBirdies ·{" "}
            <a href="https://freesound.org/s/578524/" target="_blank" rel="noreferrer">freesound</a> ·{" "}
            <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0 1.0</a>
          </p>
          <p>
            RAIN_Downpour.Garden.Under The Tree.Grass,Leaves,Greenhouse.Rolling Thunder_EM — newlocknew ·{" "}
            <a href="https://freesound.org/s/884108/" target="_blank" rel="noreferrer">freesound</a> ·{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
          </p>
          <p className="sound-credits-mod">
            Adaptations by The Quiet Minute: trimming, loop crossfades, level
            adjustment and MP3 encoding. The rain is excerpted from the original
            recording and remains available under CC BY 4.0; no additional
            restrictions apply. The flute was additionally trimmed by two seconds at
            each end, with short edge fades.
          </p>
        </div>
      )}
    </div>
  );
}
