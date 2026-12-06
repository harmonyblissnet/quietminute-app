import { useEffect, useRef, useState } from "react";
import { palette } from "../theme";
import { breathingPatterns, sounds, durations } from "./data";
import type { BreathingPattern, Sound, BreathPhase } from "./data";
import { useT } from "../i18n/LanguageContext";
import { SoundCredits } from "./SoundCredits";

const BIG = 150;
const SMALL = 74;
const AMBIENT_LEVEL = 0.22; // gentle, under the breathing tones
const FADE_IN_S = 3;
const FADE_OUT_S = 1.2;
const PHASE_KEY: Record<BreathPhase, string> = {
  inhale: "breath.in",
  hold: "breath.hold",
  exhale: "breath.out",
};

function getAudioContext(): AudioContext | null {
  try {
    return window.AudioContext ? new window.AudioContext() : null;
  } catch {
    return null;
  }
}

// The running session: animates the circle on the pattern's rhythm, plays a soft
// synthesised tone on each in/out breath, and loops the chosen ambient sound.
//
// The ambient track streams from an <audio loop> element routed through a Web
// Audio GainNode. Routing through a gain node (rather than the element's own
// `volume`) is what lets us set a gentle level and fade in/out on iOS Safari,
// where HTMLMediaElement.volume is read-only. The MP3s are authored with loop
// crossfades, so the `loop` attribute gives a smooth, continuous bed for the
// whole session, regardless of the chosen duration. All audio is best-effort — a
// missing file or a browser that blocks audio simply means silence.
// (The per-phase guidance line is kept in English for now, like the prompts.)
function Session({
  pattern,
  sound,
  minutes,
  onComplete,
  onStop,
}: {
  pattern: BreathingPattern;
  sound: Sound;
  minutes: number;
  onComplete: () => void;
  onStop: () => void;
}) {
  const { t } = useT();
  const [phase, setPhase] = useState<BreathPhase>(pattern.cycle[0].phase);
  const [guide, setGuide] = useState(pattern.cycle[0].guide);
  const [size, setSize] = useState(SMALL);
  const [transMs, setTransMs] = useState(1000);
  const timerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const ctxRef = useRef<AudioContext | null>(null);
  const ambientRef = useRef<HTMLAudioElement | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);
  const ambientSrcRef = useRef<MediaElementAudioSourceNode | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const total = minutes * 60;
    const ctx = getAudioContext();
    ctxRef.current = ctx;
    if (ctx && ctx.state === "suspended") void ctx.resume().catch(() => {});

    // Ambient loop, routed through a GainNode so level + fades work on iOS.
    const audioEl = ambientRef.current;
    if (ctx && sound.file && audioEl) {
      try {
        audioEl.loop = true;
        if (!ambientSrcRef.current) {
          ambientSrcRef.current = ctx.createMediaElementSource(audioEl);
        }
        const gain = ctx.createGain();
        const t0 = ctx.currentTime;
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(AMBIENT_LEVEL, t0 + FADE_IN_S); // gentle fade-in
        ambientSrcRef.current.connect(gain).connect(ctx.destination);
        ambientGainRef.current = gain;
        void audioEl.play().catch(() => {});
      } catch {
        // Fallback for browsers without MediaElementSource: plain playback.
        try {
          audioEl.loop = true;
          audioEl.volume = AMBIENT_LEVEL;
          void audioEl.play().catch(() => {});
        } catch {
          // never let audio break the session
        }
      }
    }

    function tone(kind: "in" | "out") {
      const c = ctxRef.current;
      if (!c) return;
      try {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "sine";
        osc.frequency.value = kind === "in" ? 392 : 294;
        const t0 = c.currentTime;
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(0.1, t0 + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.7);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(t0);
        osc.stop(t0 + 1.8);
      } catch {
        // a tone is a nicety; never let it break the session
      }
    }

    function runPhase(index: number) {
      const s = pattern.cycle[index];
      setPhase(s.phase);
      setGuide(s.guide);
      setTransMs(s.seconds * 1000);
      if (s.phase === "inhale") {
        setSize(BIG);
        tone("in");
      } else if (s.phase === "exhale") {
        setSize(SMALL);
        tone("out");
      }
      timerRef.current = window.setTimeout(() => {
        elapsedRef.current += s.seconds;
        if (elapsedRef.current >= total) {
          onCompleteRef.current();
          return;
        }
        runPhase((index + 1) % pattern.cycle.length);
      }, s.seconds * 1000);
    }

    runPhase(0);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      const c = ctxRef.current;
      const el = ambientRef.current;
      const gain = ambientGainRef.current;
      // Gentle fade-out, then stop — avoids a click and any overlap into a next
      // session; the context is closed once the fade has finished.
      if (c && gain) {
        try {
          const now = c.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
          gain.gain.linearRampToValueAtTime(0.0001, now + FADE_OUT_S);
        } catch {
          // ignore
        }
        window.setTimeout(() => {
          try {
            if (el) {
              el.pause();
              el.currentTime = 0;
            }
          } catch {
            // ignore
          }
        }, (FADE_OUT_S + 0.1) * 1000);
        window.setTimeout(() => {
          try {
            void c.close();
          } catch {
            // ignore
          }
        }, (FADE_OUT_S + 0.2) * 1000);
      } else {
        try {
          el?.pause();
        } catch {
          // ignore
        }
        try {
          void c?.close();
        } catch {
          // ignore
        }
      }
      ctxRef.current = null;
      ambientGainRef.current = null;
    };
  }, [pattern, sound, minutes]);

  return (
    <div className="practice">
      <div className="breath-wrap">
        <div className="breath-outer">
          <div className="pulse-ring-2" style={{ width: size + 44, height: size + 44 }} />
          <div className="pulse-ring-1" style={{ width: size + 22, height: size + 22 }} />
          <div
            className="breath-circle"
            style={{
              width: size,
              height: size,
              transition: `width ${transMs}ms ease-in-out, height ${transMs}ms ease-in-out, box-shadow ${transMs}ms ease-in-out`,
              boxShadow: `0 0 ${Math.round(size / 4)}px ${palette.accentGlow}`,
            }}
          >
            <span className="breath-phase">{t(PHASE_KEY[phase])}</span>
          </div>
        </div>
      </div>
      <p className="breath-guide">{guide}</p>
      <button className="btn-back" onClick={onStop}>{t("bs.end")}</button>
      {sound.file && <audio ref={ambientRef} src={sound.file} loop preload="auto" />}
    </div>
  );
}

type Step = "pattern" | "sound" | "duration" | "session" | "done";

export function BreathingSession({ onBack }: { onBack: () => void }) {
  const { t } = useT();
  const [step, setStep] = useState<Step>("pattern");
  const [pattern, setPattern] = useState<BreathingPattern | null>(null);
  const [sound, setSound] = useState<Sound | null>(null);
  const [minutes, setMinutes] = useState<number | null>(null);

  if (step === "session" && pattern && sound && minutes) {
    return (
      <Session
        pattern={pattern}
        sound={sound}
        minutes={minutes}
        onComplete={() => setStep("done")}
        onStop={onBack}
      />
    );
  }

  if (step === "done") {
    return (
      <div className="practice">
        <span className="practice-mark">✦</span>
        <h2 className="flow-title">{t("bs.stayed")}</h2>
        <button className="btn-back" onClick={onBack}>{t("bs.backPractice")}</button>
      </div>
    );
  }

  const goBack =
    step === "sound"
      ? () => setStep("pattern")
      : step === "duration"
        ? () => setStep("sound")
        : onBack;

  return (
    <div className="practice">
      <button className="btn-back practice-back" onClick={goBack}>{t("common.back")}</button>

      {step === "pattern" && (
        <>
          <p className="practice-eyebrow">{t("bs.title")}</p>
          <p className="wi-body">{t("bs.rhythm")}</p>
          <div className="dash-cards">
            {breathingPatterns.map((p) => (
              <button
                key={p.id}
                className="mode-card"
                onClick={() => {
                  setPattern(p);
                  setStep("sound");
                }}
              >
                <span className="mode-icon">◇</span>
                <div>
                  <p className="mode-label">{p.label}</p>
                  <p className="mode-sub">{t(`bs.pattern.${p.id}.detail`)} · {t(`bs.pattern.${p.id}.mood`)}</p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {step === "sound" && (
        <>
          <p className="practice-eyebrow">{t("bs.sound")}</p>
          <div className="dash-cards">
            {sounds.map((s) => (
              <button
                key={s.id}
                className="mode-card"
                onClick={() => {
                  setSound(s);
                  setStep("duration");
                }}
              >
                <span className="mode-icon">♪</span>
                <div>
                  <p className="mode-label">{t(`bs.sound.${s.id}`)}</p>
                </div>
              </button>
            ))}
          </div>
          <SoundCredits />
        </>
      )}

      {step === "duration" && (
        <>
          <p className="practice-eyebrow">{t("bs.duration")}</p>
          <div className="dash-cards">
            {durations.map((d) => (
              <button
                key={d}
                className="mode-card"
                onClick={() => {
                  setMinutes(d);
                  setStep("session");
                }}
              >
                <span className="mode-icon">◷</span>
                <div>
                  <p className="mode-label">{d} {t("bs.min")}</p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
