// A privacy statement, authored per language and shown in the user's current
// language. Paragraph strings use a tiny markdown subset the renderer understands:
//   **bold**            → <strong>
//   [text](https://url) → <a href target=_blank rel="noreferrer">
// Keep the legal meaning identical across all five languages.
export type PrivacyBlock = { h: string } | { p: string };

export type PrivacyDoc = {
  title: string; // page <h1>
  back: string; // the back button label, e.g. "← back"
  updated: string; // the "last updated" line
  blocks: PrivacyBlock[];
};
