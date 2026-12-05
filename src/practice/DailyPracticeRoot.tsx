import { useEffect, useState } from "react";
import { useT, T } from "../i18n/LanguageContext";
import { useUnlock } from "./useUnlock";
import { WhatsInside } from "./WhatsInside";
import { Dashboard } from "./Dashboard";
import { BreathingSession } from "./BreathingSession";
import { TheRelease } from "./TheRelease";
import { SilentCalendar } from "./SilentCalendar";
import { isWelcomed, markWelcomed } from "./practiceStorage";

type Screen = "dashboard" | "breathing" | "release" | "calendar";

// A brief, one-time welcome the first time someone opens The Daily Practice.
// Fades on its own after 4s, or on tap.
function WelcomeMoment({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  useEffect(() => {
    const id = window.setTimeout(onDone, 4000);
    return () => clearTimeout(id);
  }, [onDone]);
  return (
    <div className="welcome" onClick={onDone}>
      <span className="practice-mark">✦</span>
      <p className="welcome-text"><T k="welcome.text" /></p>
      <p className="welcome-word">{t("welcome.word")}</p>
    </div>
  );
}

// The entry point for The Daily Practice. No account needed: access is a one-time
// Gumroad purchase (verified server-side) or a Substack member code, remembered
// on this device. Not unlocked → the unlock screen · unlocked → a one-time
// welcome → the practice.
export function DailyPracticeRoot({ onExit }: { onExit: () => void }) {
  const { unlocked, setUnlocked } = useUnlock();
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [welcomed, setWelcomed] = useState(isWelcomed);

  if (!unlocked) {
    return <WhatsInside onBack={onExit} onUnlocked={() => setUnlocked(true)} />;
  }

  if (!welcomed) {
    return <WelcomeMoment onDone={() => { markWelcomed(); setWelcomed(true); }} />;
  }

  const back = () => setScreen("dashboard");
  if (screen === "breathing") return <BreathingSession onBack={back} />;
  if (screen === "release")
    return <TheRelease onBack={back} onToBreathing={() => setScreen("breathing")} />;
  if (screen === "calendar") return <SilentCalendar onBack={back} />;
  return <Dashboard onOpen={(s) => setScreen(s)} onExit={onExit} />;
}
