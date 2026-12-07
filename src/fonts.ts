// Self-hosted fonts (replaces the Google Fonts @import — no external requests).
// Cormorant Garamond (titles) and Jost (body/UI), only the weights/styles the app
// uses, latin + latin-ext subsets (cover EN/NL/DE/FR/ES). Each @font-face lists
// woff2 first; the service worker precaches the woff2 so fonts work on the first
// offline cold start. Fonts are SIL Open Font License 1.1 — see public/fonts/OFL.txt.
//
// Cormorant Garamond — ital,wght 0,300 0,400 0,500 1,300 1,400
import "@fontsource/cormorant-garamond/latin-300.css";
import "@fontsource/cormorant-garamond/latin-ext-300.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-ext-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-ext-500.css";
import "@fontsource/cormorant-garamond/latin-300-italic.css";
import "@fontsource/cormorant-garamond/latin-ext-300-italic.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-ext-400-italic.css";
// Jost — wght 300 400 500
import "@fontsource/jost/latin-300.css";
import "@fontsource/jost/latin-ext-300.css";
import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-ext-400.css";
import "@fontsource/jost/latin-500.css";
import "@fontsource/jost/latin-ext-500.css";
