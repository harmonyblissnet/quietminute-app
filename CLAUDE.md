# CLAUDE.md

Guidance for Claude Code when working on **The Quiet Minute**.

## What this is

A gentle React mindfulness app. The user picks a "mode" on the home screen and
is guided through a short flow that ends in a moment called *The Return*.

It is a **freemium** product: the core practice stays free and open to everyone
with **no account and no email**. The paid layer — **The Daily Practice**, a
one-time unlock — lives in `src/practice/`. Access is **device-based, not
account-based**: a buyer unlocks it with a **Gumroad** license key (verified
server-side via the Gumroad license API in `api/gumroad-verify.ts`; Gumroad is a
Merchant of Record, so it handles global VAT), or a **Substack** member enters an
access code checked server-side against an env var (`api/access-code.ts`). A valid
unlock is remembered on the device and re-validated on load when online — so a
refund, revoked license or rotated code ends access — while staying available
offline. Go-live needs no configuration (the Gumroad product link and id ship as
committed defaults). There is no sign-in on the paid path.

A Supabase email sign-in (`src/auth/`, `src/lib/supabase.ts`) remains in the
codebase but is **dormant** — not used by the free or the paid flow. Keep it only
for a possible future accounts feature.

## Commands

```bash
npm install        # install dependencies (the SessionStart hook does this on the web)
npm run dev        # dev server at http://localhost:5173
npm run build      # tsc -b (typecheck) + vite build → dist/
npm run preview    # serve the production build
```

**Environment:** the app runs with **no env vars** as the free, account-less
experience. For the paid unlock, set `VITE_GUMROAD_PRODUCT_URL` (the public "Buy
once" link) and, server-side in Vercel, `GUMROAD_PRODUCT_ID` and
`SUBSTACK_ACCESS_CODE`. See `.env.example`. The build never needs any of them.

**Validation:** run `npm test` (Node's built-in runner over `tests/*.test.ts`,
no extra dependencies) and `npm run build` (full TypeScript typecheck + bundle).
Green tests and a clean build are the bar for "it works." There is no linter.

## Architecture

The free experience still lives almost entirely in `src/App.tsx`, top to bottom:

1. **`css`** — one big template string of all global styles, injected once via
   `<style>{css}</style>` in `App`. Class names are kebab-case. Interpolates
   `palette` tokens. Imports Google Fonts: **Cormorant Garamond** (serif,
   titles) and **Jost** (sans, body/UI).
2. **Shared components** — `BreathingCircle({ onComplete })` (4-count
   inhale → hold → exhale, 5 cycles, then `onComplete`; now in
   `src/components/BreathingCircle.tsx`, shared by the flows and the check-in)
   and `FinalActions({ onHome })` (the closing footer on every flow).
3. **Flow components** — `NoSpaceFlow`, `HeadFullFlow`, `EndOfDayFlow`,
   `JustBreatheFlow`. Each takes `{ onBack }` and is a small `step` state
   machine reusing `BreathingCircle` / `FinalActions`.
4. **`modes`** — the home-screen cards: `{ id, icon, label, subtitle }`.
5. **`QuietMinuteTool`** — holds `selected` mode state; shows the home grid (the
   free flows) plus the link into the members area (always shown; it opens the
   unlock screen).
6. **`App`** — wraps everything in `<AuthProvider>`, injects `css`, renders the
   header, switches between the free tool and `PremiumArea`, and the footer.

Other modules (added as the app grows beyond a single file):

- **`src/theme.ts`** — `palette`, the single source of truth for color. Every
  color references a `palette.*` token; never hardcode a hex value.
- **`src/lib/supabase.ts`** — the Supabase client, created from env vars.
  Exports `supabase` (or `null` if unconfigured) and `isSupabaseConfigured`.
- **`src/auth/AuthContext.tsx`** — `AuthProvider` + `useAuth()`. Manages the
  session and exposes `signInWithMagicLink`, `signInWithPassword`,
  `signUpWithPassword`, `signOut`, plus `configured` / `loading` / `user`.
- **`src/auth/AuthScreen.tsx`** — the sign-in / create-account UI (magic link
  **and** email + password), styled with co-located CSS that reuses global
  classes like `.btn-primary`.
- **`src/practice/`** — **The Daily Practice**, the paid layer. `DailyPracticeRoot`
  gates it on a **device unlock** (`useUnlock` + `accessStorage.ts`): not unlocked
  → `WhatsInside` (the unlock screen: Buy once via Gumroad + license-key entry, or
  a Substack member code) → unlocked → a one-time welcome → the practice. The key
  or code is verified server-side (`api/gumroad-verify.ts`, `api/access-code.ts`)
  and then remembered on the device. Screens: `Dashboard` (day-rotating reflection
  prompt + cards + one-time upsell), `BreathingSession` (pattern/sound/duration →
  animated circle + Web Audio tones), `TheRelease` (hold-to-release),
  `SilentCalendar`. `data.ts` holds the copy/patterns; `practiceStorage.ts` keeps
  the local calendar marks and welcome flag (non-sensitive UX state).
- **`public/audio/`** — drop-in ambient MP3s (optional).
- **`src/checkin/`** — the free **daily check-in** (a small Return): onboarding,
  the check-in form (moods max 2 / free-text feeling / energy / note), a local
  rule-based `insight.ts`, the 7 witnessing dots, history + clear data, and a
  free breath. Stored only in localStorage (`checkinStorage.ts`) — the third
  privacy world. Reachable from the home screen; also feeds the premium Silent
  Calendar. Insight sentences are translated; the mood ids drive the rules.

`src/main.tsx` mounts `<App />`; `src/index.css` is a minimal reset.

## Adding a new flow

1. Write `function NewFlow({ onBack }: { onBack: () => void })` as a `step`
   state machine; reuse `BreathingCircle` and end with `FinalActions`.
2. Add an entry to `modes` with a unique `id`, a unicode glyph `icon`
   (e.g. `✦ ◈ ◯ ◌`), a short `label`, and a `subtitle`.
3. Render it in `QuietMinuteTool`:
   `{selected === "new-id" && <NewFlow onBack={goHome} />}`.
4. Add any new styles as classes in the `css` string, using `palette` tokens
   (imported from `./theme`).

## Payments & access

- The paid unlock is **device-based**, verified **server-side** (`api/gumroad-verify.ts`
  for a Gumroad license key, `api/access-code.ts` for a Substack code) — never
  trust the client. The unlock is remembered on the device and re-validated on
  load when online: `useUnlock` revokes only on an explicit 401 and keeps access
  on anything else, so it works offline. The revoke rule is `shouldRevoke` in
  `src/practice/entitlement.ts`. `api/gumroad-verify.ts` (logic + tests in
  `api/_gumroad.mjs`) returns 401 **only** on a definitive Gumroad verdict
  (invalid / refunded / disputed / chargebacked) and 503 for any temporary
  failure (5xx, rate limit, timeout, malformed body), so an outage never revokes
  a paying customer.
- Go-live needs **no configuration**: the Gumroad product link (`GUMROAD_URL` in
  `data.ts`) and product id (default in `api/gumroad-verify.ts`) ship as committed
  defaults. Optional overrides — `VITE_GUMROAD_PRODUCT_URL`, `GUMROAD_PRODUCT_ID`,
  and `SUBSTACK_ACCESS_CODE` (enables the member-code doorway) — keep secrets
  server-side in Vercel, never in the bundle. Never commit `.env.local`.
- Only the license key or code is sent on verify — never reflections, check-ins
  or calendar data.
- **Serverless import rule:** the app is `type: module`, so `api/` functions run as
  ESM. Shared helpers are plain-JS **`.mjs`** imported with their explicit
  extension (`./_body.mjs`, `./_gumroad.mjs`). Do NOT use extensionless or `.ts`
  relative imports in `api/` — ESM can't resolve them at runtime and the function
  crashes on Vercel with `FUNCTION_INVOCATION_FAILED`. The tests import the same
  `.mjs` files, so what's tested is what's deployed.
- The free practice must always work with no account, no email, and no network.
- Supabase auth (`src/auth/`, `useAuth()`) is kept but **dormant**; don't wire new
  features to it without a decision to revive accounts.

## PWA & offline

- Installable PWA via **`vite-plugin-pwa`** (Workbox `generateSW`). Config is in
  **`pwa.config.ts`** (manifest + workbox), imported by `vite.config.ts` and the
  tests. Manifest: name "The Quiet Minute", short_name "Quiet Minute", `standalone`,
  colours = `palette.bg`. Icons live in **`public/icons/`** (192/512 `any` +
  `maskable`), plus `public/apple-touch-icon.png` and `public/favicon*`; Apple +
  theme-color meta are in `index.html`.
- The service worker **precaches the app shell** (JS/CSS/HTML/icons/manifest — the
  bundle holds all five languages and all UI) and **runtime-caches** Google Fonts
  (CacheFirst) and the ambient **audio** (CacheFirst + `rangeRequests` for iOS). It
  **never** caches `/api` (verification is always network-only) via
  `navigateFallbackDenylist` + no `/api` runtime rule (asserted in
  `tests/pwa.test.ts`). MP3s are runtime-cached, not precached.
- Updates: `registerType: 'prompt'` + `skipWaiting: false` — a new SW **waits** and
  the user refreshes via the discreet note, so active sessions / unsaved reflections
  are never interrupted and versions never mix.
- **`src/pwa/PwaStatus.tsx`** registers the SW (`virtual:pwa-register/react`) and
  shows two discreet, translated notes (`pwa.*`). "ready to use offline" appears
  only when the SW actually **controls** the page AND all four MP3s are present in
  the Cache Storage as **complete 200** responses (a bare fetch, or a partial 206,
  doesn't count — it size-verifies each against Content-Length); it warms them
  (skipped on data-saver), is re-checked every load (repairing an evicted/partial
  file) and shows only on the transition to ready, never a persisted/stale claim.
  "a new version is ready → refresh" never auto-reloads; dismissing it is
  session-only (the hook re-prompts on the next load). Offline font fallback uses
  Georgia (serif) / system-ui (sans) until the Google Fonts are cached.
- Offline paid access is preserved by `useUnlock` (trusts the local record; an
  offline re-verify throws and keeps access; revoke only on an explicit 401). New
  activations/restores still require the network. Service-worker cache cleanup only
  touches Workbox caches — never localStorage (check-ins, unlock, language).

## Voice & design

The copy is the product. Keep it: second person, calm, unhurried, lowercase
where it already is, no pressure or productivity framing, no exclamation. The
visual language is warm cream + muted gold, generous spacing, soft shadows,
serif headings. Match the existing tone closely — including in the auth and
members copy.

## Privacy (do not break this)

Three strictly separate worlds:

- **Flow content** — anything the user types in a *flow* (the exercises) is held
  only in React state and is **never** persisted, logged, or sent anywhere,
  **including never sent to Supabase or any database**. The "never saved"
  promise in the flow UI is absolute. Do not add storage, analytics, or network
  calls for user-entered flow text.
- **Unlock data** — unlocking the paid layer sends a Gumroad license key or a
  Substack code to our own serverless function for a one-time check; it is then
  remembered only on the device, never stored on our servers and never tied to an
  account. (Gumroad keeps its own record of the purchase.)
- **Check-in data** — the daily check-in (`src/checkin/`) is deliberately saved,
  but **only in localStorage on the device**: never sent anywhere, no account,
  no network, cleared anytime. Its rule-based insights are computed locally. This
  is a *separate, explicit* promise, distinct from the flows' "never saved" — and
  the check-in UI says so.

Never let these cross: flow text must never reach the network, an account, or
the database.
