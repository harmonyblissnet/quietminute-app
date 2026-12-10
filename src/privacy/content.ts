// All five privacy statements, keyed by language. The renderer
// (src/PrivacyStatement.tsx) shows privacyDocs[currentLang], falling back to
// English. English (content.en.ts) is authoritative; the other four mirror its
// blocks one-for-one with identical legal meaning.
import type { Lang } from "../i18n/translations";
import type { PrivacyDoc } from "./types";
import { en } from "./content.en";
import { nl } from "./content.nl";
import { de } from "./content.de";
import { fr } from "./content.fr";
import { es } from "./content.es";

export const privacyDocs: Record<Lang, PrivacyDoc> = { en, nl, de, fr, es };
